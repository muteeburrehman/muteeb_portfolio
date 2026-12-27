"""Shared Muteeb Labs branded email layout, readable in light and dark mode.

Colours are light by default. Gmail recolours light emails for dark mode by itself; Apple
Mail uses DARK_CSS below. The logo carries its own dark background, so it is safe on both.
"""

from __future__ import annotations

import html
import os

from services.mail_assets import logo_cid_src

# Site palette (src/styles/site.css)
BG_OUTER = "#f1f6f3"
BG_SOFT = "#eaf5ef"
CARD = "#ffffff"
CARD_BORDER = "#d3ddd8"
TEXT = "#10231c"
TEXT_MUTED = "#4c5f56"
TEXT_DIM = "#56695f"
PRIMARY = "#0d6b4a"

# Matches the inline colours above, so templates need no extra class names.
DARK_CSS = f"""
@media (prefers-color-scheme: dark) {{
  [style*="background:{BG_OUTER}"] {{ background: #0b1512 !important; }}
  [style*="background:{CARD}"] {{ background: #13211c !important; }}
  [style*="background:{BG_SOFT}"] {{ background: #1b2d26 !important; }}
  [style*="solid {CARD_BORDER}"] {{ border-color: #33473f !important; }}
  [style*="border-left:4px"] {{ border-left-color: #8fe3bf !important; }}
  [style*="color:{TEXT}"] {{ color: #eef7f2 !important; }}
  [style*="color:{TEXT_MUTED}"] {{ color: #bccdc5 !important; }}
  [style*="color:{TEXT_DIM}"] {{ color: #a3b6ad !important; }}
  a[style*="color:{PRIMARY}"] {{ color: #8fe3bf !important; }}
}}
"""

BRAND = os.getenv("MAIL_BRAND_NAME", "Muteeb Labs")
SIGN_NAME = os.getenv("MAIL_SIGN_NAME", "Muteeb Ur Rehman")
SIGN_TITLE = os.getenv("MAIL_SIGN_TITLE", "Full Stack Developer & AI Engineer")
SITE_URL = (os.getenv("PUBLIC_SITE_URL") or "https://muteeblabs.com").rstrip("/")
CONTACT_EMAIL = (os.getenv("EMAIL_FROM") or os.getenv("EMAIL_TO") or "info@muteeblabs.com").strip()


def esc(value: object) -> str:
    return html.escape(str(value), quote=False)


def esc_attr(value: object) -> str:
    return html.escape(str(value), quote=True)


def site_label() -> str:
    return SITE_URL.replace("https://", "").replace("http://", "")


def logo_block() -> str:
    return (
        f'<img src="{logo_cid_src()}" width="210" height="53" alt="{esc(BRAND)}" '
        f'style="display:block;max-width:210px;height:auto;border:0;outline:none;" />'
    )


def meta_row(label: str, value: str | None) -> str:
    if not value or not str(value).strip():
        return ""
    return (
        "<tr>"
        f'<td width="128" valign="top" style="width:128px;padding:10px 12px 10px 0;'
        f"border-bottom:1px solid {CARD_BORDER};vertical-align:top;\">"
        f'<p style="margin:0;color:{TEXT_DIM};font-size:11px;font-weight:600;'
        f'letter-spacing:0.08em;text-transform:uppercase;">{esc(label)}</p>'
        "</td>"
        f'<td valign="top" style="padding:10px 0;border-bottom:1px solid {CARD_BORDER};">'
        f'<p style="margin:0;color:{TEXT};font-size:15px;line-height:1.5;font-weight:500;">'
        f"{esc(value)}</p>"
        "</td>"
        "</tr>"
    )


def accent_divider() -> str:
    return (
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 20px;">'
        f'<tr><td style="height:1px;border-top:1px solid {CARD_BORDER};font-size:0;">&#8203;</td></tr></table>'
    )


def cta_button(href: str, label: str) -> str:
    return (
        f'<a href="{esc_attr(href)}" target="_blank" rel="noopener noreferrer" '
        f'style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;'
        f"color:#ffffff;text-decoration:none;border-radius:8px;"
        f'background:{PRIMARY};">{esc(label)}</a>'
    )


def secondary_link(href: str, label: str) -> str:
    return (
        f'<a href="{esc_attr(href)}" style="color:{PRIMARY};text-decoration:none;'
        f'font-weight:500;">{esc(label)}</a>'
    )


def signature_block() -> str:
    site_href = esc_attr(SITE_URL)
    site_lbl = esc(site_label())
    return (
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:28px;">'
        f"<tr><td style=\"padding-top:18px;border-top:1px solid {CARD_BORDER};\">"
        f'<p style="margin:0;color:{TEXT};font-size:14px;line-height:1.5;font-weight:600;">{esc(SIGN_NAME)}</p>'
        f'<p style="margin:2px 0 0;color:{TEXT_DIM};font-size:12px;line-height:1.5;">{esc(SIGN_TITLE)}</p>'
        f'<p style="margin:6px 0 0;color:{TEXT_DIM};font-size:12px;line-height:1.5;">'
        f'<a href="{site_href}" target="_blank" rel="noopener noreferrer" '
        f'style="color:{PRIMARY};text-decoration:none;">{site_lbl}</a></p>'
        "</td></tr></table>"
    )


def info_box(title: str, body_html: str) -> str:
    return (
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0 0;">'
        f"<tr><td style=\"padding:14px 16px;background:{BG_SOFT};border:1px solid {CARD_BORDER};"
        f'border-radius:14px;">'
        f'<p style="margin:0 0 8px;color:{TEXT_DIM};font-size:10px;font-weight:700;'
        f'letter-spacing:0.12em;text-transform:uppercase;">{esc(title)}</p>'
        f'<p style="margin:0;color:{TEXT_MUTED};font-size:13px;line-height:1.65;">{body_html}</p>'
        "</td></tr></table>"
    )


def render_email(
    *,
    page_title: str,
    preview_text: str,
    header_title: str,
    header_subtitle: str,
    body_html: str,
    footer_html: str,
) -> str:
    return f"""<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta http-equiv="X-UA-Compatible" content="IE=edge"/>
<meta name="color-scheme" content="light dark"/>
<meta name="supported-color-schemes" content="light dark"/>
<title>{esc(page_title)}</title>
<style>:root {{ color-scheme: light dark; supported-color-schemes: light dark; }}{DARK_CSS}</style>
</head>
<body style="margin:0;padding:0;background:{BG_OUTER};
 font-family:'Inter','Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <div style="display:none;font-size:1px;color:{BG_OUTER};line-height:1px;max-height:0;opacity:0;overflow:hidden;mso-hide:all;">
    {esc(preview_text)}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
    style="background:{BG_OUTER};padding:32px 16px 48px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;">

          <tr>
            <td style="background:{CARD};padding:28px 26px;border:1px solid {CARD_BORDER};border-radius:12px;">
              {logo_block()}
              <p style="margin:24px 0 0;color:{TEXT};font-size:24px;font-weight:700;line-height:1.25;">
                {esc(header_title)}</p>
              <p style="margin:6px 0 0;color:{TEXT_MUTED};font-size:15px;line-height:1.55;">
                {header_subtitle}</p>
              {body_html}
            </td>
          </tr>

          <tr>
            <td style="padding:22px 8px 0;text-align:center;">
              <p style="margin:0;color:{TEXT_DIM};font-size:11px;line-height:1.65;">{footer_html}</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""
