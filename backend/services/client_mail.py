"""Short, plain-looking emails sent to visitors (contact reply, booking confirmation).

Kept free of images, dark layouts and hidden preview text so they read like a normal
personal email. Visitor-typed text is never repeated here: anyone can enter another
person's address in the form, so echoing it would let spammers mail through our domain.
"""

from __future__ import annotations

import html
import os
import re
from typing import NamedTuple

from schemas.contact import ContactSubmission
from services.booking_store import BookingRecord
from services.booking_urls import booking_cancel_url, public_site_base

BRAND = os.getenv("MAIL_BRAND_NAME", "Muteeb Labs")
SIGN_NAME = os.getenv("MAIL_SIGN_NAME", "Muteeb Ur Rehman")
SIGN_ROLE = "Founder, Muteeb Labs LLC"

# Letters in any language, joined by apostrophes or hyphens. No dots, slashes or digits,
# so a link typed into the name field cannot reach the email.
_NAME_RE = re.compile(r"[^\W\d_]+(?:['’-][^\W\d_]+)*")
_MAX_NAME_LEN = 30


class ClientEmail(NamedTuple):
    subject: str
    plain: str
    html: str


def safe_first_name(full_name: str | None) -> str | None:
    """First name if it looks like a real one, otherwise None."""
    words = (full_name or "").split()
    if not words:
        return None
    first = words[0].strip(".,")
    if len(first) <= _MAX_NAME_LEN and _NAME_RE.fullmatch(first):
        return first
    return None


def _link(url: str, label: str | None = None) -> str:
    return f'<a href="{html.escape(url, quote=True)}">{html.escape(label or url)}</a>'


def _compose(subject: str, name: str | None, paragraphs: list[tuple[str, str]]) -> ClientEmail:
    """Build matching plain and HTML bodies from (plain, html) paragraph pairs."""
    site = public_site_base()
    site_label = site.split("://", 1)[-1]
    greeting = f"Hi {name}," if name else "Hi,"
    parts = [
        (greeting, html.escape(greeting)),
        *paragraphs,
        (
            f"{SIGN_NAME}\n{SIGN_ROLE}\n{site}",
            f"{html.escape(SIGN_NAME)}<br>{html.escape(SIGN_ROLE)}<br>{_link(site, site_label)}",
        ),
    ]
    plain = "\n\n".join(p for p, _ in parts) + "\n"
    body = "\n".join(f'<p style="margin:0 0 16px;">{h}</p>' for _, h in parts)
    page = (
        '<!DOCTYPE html>\n<html lang="en">\n<head><meta charset="utf-8"></head>\n'
        '<body style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;">\n'
        f"{body}\n</body>\n</html>\n"
    )
    return ClientEmail(subject, plain, page)


def _same(text: str) -> tuple[str, str]:
    return text, html.escape(text)


def contact_reply(data: ContactSubmission) -> ClientEmail:
    name = safe_first_name(data.name)
    window = os.getenv("MAIL_REPLY_WINDOW", "usually within one day")
    subject = f"We got your message, {name}" if name else "We got your message"
    return _compose(
        subject,
        name,
        [
            _same(
                f"Thanks for contacting {BRAND}. I've received your message and will reply "
                f"personally, {window}."
            ),
            _same("If you'd like to add anything, just reply to this email."),
        ],
    )


def booking_confirmation(booking: BookingRecord, when: str) -> ClientEmail:
    name = safe_first_name(booking.name)
    site = public_site_base()
    link = (booking.meeting_link or "").strip()

    details_plain = f"When: {when}"
    details_html = f"When: <strong>{html.escape(when)}</strong>"
    # Without MEETING_LINK the booking stores the contact page, which is not a call to join.
    if link and link.rstrip("/") != f"{site}/contact":
        details_plain += f"\nJoin the call: {link}"
        details_html += f"<br>Join the call: {_link(link)}"
        paragraphs = [(details_plain, details_html)]
    else:
        paragraphs = [
            (details_plain, details_html),
            _same("I'll email you the link to join before the call."),
        ]

    paragraphs.append(_same("The attached calendar invite adds the call to your calendar, in your own time zone."))
    paragraphs.append(_same("We'll talk through your project and agree the next steps."))

    if booking.cancel_token:
        cancel = booking_cancel_url(booking.cancel_token)
        book = f"{site}/book"
        paragraphs.append(
            (
                f"If you can't make it, cancel here: {cancel}\n"
                f"You can then pick a new time: {book}",
                f"If you can't make it, you can {_link(cancel, 'cancel the call')} "
                f"and then {_link(book, 'pick a new time')}.",
            )
        )
    paragraphs.append(_same("Any questions, just reply to this email."))

    return _compose(
        f"Your call with {BRAND} is confirmed",
        name,
        [_same("Your call is booked."), *paragraphs],
    )
