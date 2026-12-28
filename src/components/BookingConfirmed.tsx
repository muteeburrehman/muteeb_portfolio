import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatBookingDateTime, type BookingResult } from '../lib/bookingApi'
import { EmailInboxNotice } from './EmailInboxNotice'
import { CheckIcon } from './icons'

/** Without a saved meeting link, the server returns the contact page, which is not a call to join. */
function joinLink(link: string) {
  return /\/contact\/?$/.test(link) ? null : link
}

function googleCalendarUrl({ start, end }: BookingResult, link: string | null) {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Call with Muteeb Labs',
    dates: `${stamp(start)}/${stamp(end)}`,
    details: link ? `Join the call: ${link}` : 'Muteeb Labs will email you the link to join.',
  })
  if (link) params.set('location', link)
  return `https://calendar.google.com/calendar/render?${params}`
}

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button type="button" className="btn btn--line" onClick={copy}>
      <span aria-live="polite">
        {status === 'copied' ? 'Copied' : status === 'failed' ? 'Select the link to copy it' : 'Copy link'}
      </span>
    </button>
  )
}

/** Everything the visitor needs for the call, so nothing depends on the email arriving. */
export function BookingConfirmed({
  booking,
  email,
  framed,
}: {
  booking: BookingResult
  email: string
  framed: boolean
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const link = joinLink(booking.meeting_link)
  const cancel = booking.cancel_url ? new URL(booking.cancel_url) : null

  useEffect(() => {
    const heading = headingRef.current
    if (!heading) return
    heading.focus({ preventScroll: true })
    if (heading.getBoundingClientRect().top < 160) heading.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [])

  return (
    <div className={framed ? 'booked panel-surface' : 'booked'}>
      <div>
        <span className="guide__done"><CheckIcon /></span>
        <h2 ref={headingRef} tabIndex={-1} className="guide__title">You're booked</h2>
        <p className="booked__when">{formatBookingDateTime(booking.start, booking.timezone)}</p>
      </div>

      <div className="booked__link">
        <h3>{link ? 'Your meeting link' : 'How to join'}</h3>
        {link ? (
          <>
            <a href={link} target="_blank" rel="noopener noreferrer" className="link">{link.replace(/^https?:\/\//, '')}</a>
            <p>Open it at the time of your call.</p>
          </>
        ) : (
          <p>We'll email you the link to join before the call.</p>
        )}
      </div>

      <div className="booked__actions">
        <a
          href={googleCalendarUrl(booking, link)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--main"
        >
          Add to Google Calendar
        </a>
        {link ? <CopyButton text={link} /> : null}
      </div>

      <p className="booked__cancel">Your email has a calendar invite too, so you only need one of them.</p>

      <EmailInboxNotice email={email} />

      {cancel ? (
        <p className="booked__cancel">
          Can't make it?{' '}
          <Link to={cancel.pathname + cancel.search} className="link">Cancel this call</Link>, then book a new time.
        </p>
      ) : null}
    </div>
  )
}
