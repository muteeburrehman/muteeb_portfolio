"""Email notifications when a consultation is booked or cancelled."""

from __future__ import annotations

import logging
import os
from datetime import datetime

from services.booking_email_html import (
    render_client_cancel_html,
    render_team_booking_html,
    render_team_cancel_html,
)
from services.booking_store import BookingRecord
from services.calendar_invite import CalendarInvite, booking_invite
from services.booking_urls import booking_cancel_url, public_site_base
from services.client_mail import booking_confirmation, safe_first_name
from services.email_service import (
    admin_notification_recipients,
    send_client_email,
    send_raw_email,
    sender_address,
    smtp_connection,
)

logger = logging.getLogger(__name__)
BRAND = os.getenv("MAIL_BRAND_NAME", "Muteeb Labs")
# Shown only in admin booking notifications — not on the public site or client emails.
ADMIN_REFERENCE_TZ = os.getenv("BOOKING_ADMIN_REFERENCE_TIMEZONE", "Asia/Karachi").strip() or "Asia/Karachi"


def _format_when(starts_at: datetime, tz_name: str) -> str:
    try:
        from zoneinfo import ZoneInfo

        local = starts_at.astimezone(ZoneInfo(tz_name))
        zone = local.strftime("%Z")
        if zone[:1] in "+-":  # zones without a short name, such as Dubai
            zone = f"GMT{zone}"
        return f"{local:%A, %B} {local.day}, {local.year} at {local.hour % 12 or 12}:{local:%M %p} {zone}"
    except Exception:
        return starts_at.strftime("%Y-%m-%d %H:%M UTC")


def _format_admin_reference_when(starts_at: datetime, booking_tz_name: str) -> str | None:
    """Pakistan (or other admin) time for internal inbox notifications."""
    if not ADMIN_REFERENCE_TZ or ADMIN_REFERENCE_TZ == booking_tz_name:
        return None
    return _format_when(starts_at, ADMIN_REFERENCE_TZ)


def _client_when(booking: BookingRecord, office_tz: str) -> str:
    """The visitor's own time, as they saw it when booking."""
    return _format_when(booking.starts_at, booking.client_timezone or office_tz)


def _client_invite(booking: BookingRecord, email_user: str, *, cancelled: bool = False) -> CalendarInvite:
    """Never repeats what the visitor typed: anyone can enter another person's address."""
    details = f"Join the call: {booking.meeting_link}"
    if booking.cancel_token:
        details += f"\nCan't make it? Cancel here: {booking_cancel_url(booking.cancel_token)}"
    return booking_invite(
        booking,
        organizer=sender_address(email_user),
        organizer_name=BRAND,
        attendees=[booking.email],
        title=f"Call with {BRAND}",
        details=details,
        cancelled=cancelled,
    )


def _team_invite(
    booking: BookingRecord, email_user: str, team: list[str], *, cancelled: bool = False
) -> CalendarInvite:
    details = [
        f"Join the call: {booking.meeting_link}",
        f"Email: {booking.email}",
        f"Company: {booking.company or '—'}",
        f"Notes: {booking.notes or '—'}",
    ]
    return booking_invite(
        booking,
        organizer=sender_address(email_user),
        organizer_name=BRAND,
        attendees=[*team, booking.email],
        title=f"Call: {booking.name}",
        details="\n".join(details),
        cancelled=cancelled,
    )


def send_booking_emails(booking: BookingRecord, tz_name: str) -> None:
    when = _format_when(booking.starts_at, tz_name)
    when_client = _client_when(booking, tz_name)
    when_admin = _format_admin_reference_when(booking.starts_at, tz_name)
    team_recipients = admin_notification_recipients()
    if not team_recipients:
        logger.warning("No admin recipients (EMAIL_TO / EMAIL_ADMIN_COPY) — skipping team booking email")

    team_subject = f"[{BRAND}] New consultation — {booking.name} ({when})"
    team_body = (
        f"New booking on the website.\n\n"
        f"Name: {booking.name}\n"
        f"Email: {booking.email}\n"
        f"Company: {booking.company or '—'}\n"
        f"Phone: {booking.phone or '—'}\n"
        f"When: {when}\n"
    )
    if when_admin:
        team_body += f"Pakistan time: {when_admin}\n"
    if when_client != when:
        team_body += f"Client's time: {when_client}\n"
    team_body += (
        f"Meeting link: {booking.meeting_link}\n"
        f"Notes: {booking.notes or '—'}\n"
        f"Booking ID: {booking.id}\n"
    )
    if booking.hubspot_deal_id:
        team_body += f"\nHubSpot deal: {booking.hubspot_deal_id}\n"
    if booking.cancel_token:
        team_body += f"\nCancel link: {booking_cancel_url(booking.cancel_token)}\n"

    try:
        with smtp_connection() as (smtp, email_user):
            if team_recipients:
                try:
                    send_raw_email(
                        to_addrs=team_recipients,
                        subject=team_subject,
                        plain_body=team_body,
                        html_body=render_team_booking_html(
                            booking=booking,
                            when=when,
                            when_admin_reference=when_admin,
                            when_client=when_client if when_client != when else None,
                        ),
                        reply_to=booking.email,
                        smtp=smtp,
                        email_user=email_user,
                        invite=_team_invite(booking, email_user, team_recipients),
                    )
                except Exception:
                    logger.exception("Team booking email failed")

            try:
                send_client_email(
                    booking.email,
                    booking_confirmation(booking, when_client),
                    smtp=smtp,
                    email_user=email_user,
                    invite=_client_invite(booking, email_user),
                )
            except Exception:
                logger.exception("Client booking confirmation email failed for <%s>", booking.email)
    except Exception:
        logger.exception("SMTP connection failed for booking emails %s", booking.id)


def send_booking_cancelled_email(booking: BookingRecord, tz_name: str) -> None:
    when = _format_when(booking.starts_at, tz_name)
    when_admin = _format_admin_reference_when(booking.starts_at, tz_name)
    team_recipients = admin_notification_recipients()
    when_client = _client_when(booking, tz_name)
    first = safe_first_name(booking.name) or "there"

    try:
        with smtp_connection() as (smtp, email_user):
            if team_recipients:
                try:
                    cancel_plain = (
                        f"Booking cancelled.\n\n"
                        f"Name: {booking.name}\n"
                        f"Email: {booking.email}\n"
                        f"Was scheduled: {when}\n"
                    )
                    if when_admin:
                        cancel_plain += f"Pakistan time: {when_admin}\n"
                    cancel_plain += (
                        f"Booking ID: {booking.id}\n"
                        f"The time slot is now available for other clients.\n"
                    )
                    send_raw_email(
                        to_addrs=team_recipients,
                        subject=f"[{BRAND}] Booking cancelled — {booking.name}",
                        plain_body=cancel_plain,
                        html_body=render_team_cancel_html(
                            booking=booking,
                            when=when,
                            when_admin_reference=when_admin,
                        ),
                        reply_to=booking.email,
                        smtp=smtp,
                        email_user=email_user,
                        invite=_team_invite(booking, email_user, team_recipients, cancelled=True),
                    )
                except Exception:
                    logger.exception("Team cancel email failed")

            try:
                send_raw_email(
                    to_addrs=[booking.email],
                    subject=f"Your call with {BRAND} is cancelled",
                    plain_body=(
                        f"Hi {first},\n\n"
                        f"Your call on {when_client} is cancelled.\n\n"
                        f"If you added the call to your calendar yourself, please delete that copy.\n\n"
                        f"You can book a new time here: {public_site_base()}/book\n\n"
                        f"— {os.getenv('MAIL_SIGN_NAME', 'Muteeb Ur Rehman')}\n"
                        f"{BRAND}\n"
                    ),
                    html_body=render_client_cancel_html(when=when_client, first_name=first),
                    smtp=smtp,
                    email_user=email_user,
                    invite=_client_invite(booking, email_user, cancelled=True),
                )
            except Exception:
                logger.exception("Client cancel email failed")
    except Exception:
        logger.exception("SMTP connection failed for cancel emails %s", booking.id)
