"""Calendar invites for booked calls. Google, Outlook and Apple calendars read them from the email."""

from __future__ import annotations

from datetime import datetime, timezone
from email.mime.base import MIMEBase
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import NamedTuple

from services.booking_store import BookingRecord

REMINDER_MINUTES = 30


class CalendarInvite(NamedTuple):
    method: str  # REQUEST adds the call, CANCEL takes it off again.
    ics: str


def _utc(moment: datetime) -> str:
    return moment.astimezone(timezone.utc).strftime("%Y%m%dT%H%M%SZ")


def _text(value: str) -> str:
    """Escape a value so typed text can never start a new calendar field."""
    value = value.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,")
    return "\\n".join(value.splitlines())


def _fold(line: str) -> str:
    """Calendar lines may hold 75 bytes. Longer ones continue after a line break and a space."""
    chunks, current, size = [], "", 0
    for char in line:
        width = len(char.encode("utf-8"))
        if size + width > 74:
            chunks.append(current)
            current, size = "", 0
        current += char
        size += width
    return "\r\n ".join([*chunks, current])


def booking_invite(
    booking: BookingRecord,
    *,
    organizer: str,
    organizer_name: str,
    attendees: list[str],
    title: str,
    details: str,
    cancelled: bool = False,
) -> CalendarInvite:
    """The same booking always has the same UID, so a cancellation finds the original event."""
    method = "CANCEL" if cancelled else "REQUEST"
    link = (booking.meeting_link or "").strip()
    quoted_name = organizer_name.replace('"', "")
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Muteeb Labs//Booking//EN",
        "CALSCALE:GREGORIAN",
        f"METHOD:{method}",
        "BEGIN:VEVENT",
        f"UID:{booking.id}@{organizer.rsplit('@', 1)[-1]}",
        f"SEQUENCE:{1 if cancelled else 0}",
        f"DTSTAMP:{_utc(datetime.now(timezone.utc))}",
        f"DTSTART:{_utc(booking.starts_at)}",
        f"DTEND:{_utc(booking.ends_at)}",
        f"SUMMARY:{_text(title)}",
        f"DESCRIPTION:{_text(details)}",
        f"LOCATION:{_text(link)}",
        f'ORGANIZER;CN="{quoted_name}":mailto:{organizer}',
        *(
            f"ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:{address}"
            for address in attendees
        ),
        f"STATUS:{'CANCELLED' if cancelled else 'CONFIRMED'}",
        "TRANSP:OPAQUE",
    ]
    if not cancelled:
        lines += [
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{_text(title)}",
            f"TRIGGER:-PT{REMINDER_MINUTES}M",
            "END:VALARM",
        ]
    lines += ["END:VEVENT", "END:VCALENDAR"]
    return CalendarInvite(method, "\r\n".join(map(_fold, lines)) + "\r\n")


def invite_part(invite: CalendarInvite) -> MIMEText:
    """The copy mail apps read to show the event inside the email."""
    part = MIMEText(invite.ics, "calendar", "utf-8")
    part.set_param("method", invite.method)
    return part


def with_invite_file(content: MIMEBase, invite: CalendarInvite) -> MIMEMultipart:
    """Wrap the email so it also carries invite.ics, for apps that only open attachments."""
    outer = MIMEMultipart("mixed")
    outer.attach(content)
    attachment = invite_part(invite)
    attachment.add_header("Content-Disposition", "attachment", filename="invite.ics")
    outer.attach(attachment)
    return outer
