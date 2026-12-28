import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  createBooking,
  fetchSlots,
  formatBookingDateTime,
  formatDateKeyInTimeZone,
  formatDisplayDate,
  formatTimeZoneLabel,
  withCampaign,
  type BookingResult,
  type BookingSlot,
} from '../lib/bookingApi'
import { BookingConfirmed } from './BookingConfirmed'
import { ArrowIcon, ClockIcon } from './icons'

const DAY_MS = 86_400_000
const DAYS_SHOWN = 21
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const dayMs = (key: string) => Date.parse(`${key}T12:00:00Z`)
const toKey = (ms: number) => new Date(ms).toISOString().slice(0, 10)
/** Monday is 0. */
const weekday = (key: string) => (new Date(dayMs(key)).getUTCDay() + 6) % 7

const timeIn = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date(iso))

/** Open times grouped by day, as the visitor's own clock and calendar show them. */
function groupByDay(slots: BookingSlot[], timeZone: string) {
  const days = new Map<string, BookingSlot[]>()
  for (const slot of slots) {
    const key = formatDateKeyInTimeZone(new Date(slot.start), timeZone)
    days.set(key, [...(days.get(key) ?? []), slot])
  }
  return days
}

/** Whole weeks from the first to the last open day. Weekends show only when they have open times. */
function calendarDays(days: Map<string, BookingSlot[]>) {
  const keys = [...days.keys()].sort()
  if (keys.length === 0) return { columns: 5, cells: [] }
  const columns = Math.max(5, ...keys.map((key) => weekday(key) + 1))
  const start = dayMs(keys[0]) - weekday(keys[0]) * DAY_MS
  const cells: string[] = []
  for (let ms = start; ms <= dayMs(keys[keys.length - 1]) || cells.length % columns !== 0; ms += DAY_MS) {
    if (weekday(toKey(ms)) < columns) cells.push(toKey(ms))
  }
  return { columns, cells }
}

/** Pick a day and time, then leave a name and email. Used on the tax pages. */
export function CallPicker({ topic, source }: { topic: string; source: string }) {
  const zone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York', [])
  const [slots, setSlots] = useState<BookingSlot[] | null>(null)
  const [officeZone, setOfficeZone] = useState(zone)
  const [failed, setFailed] = useState(false)
  const [day, setDay] = useState('')
  const [slot, setSlot] = useState<BookingSlot | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [details, setDetails] = useState({ name: '', email: '', company: '', notes: '' })
  const [booked, setBooked] = useState<BookingResult | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const load = useCallback(() => {
    const today = formatDateKeyInTimeZone(new Date(), 'America/Denver')
    fetchSlots(today, toKey(dayMs(today) + DAYS_SHOWN * DAY_MS))
      .then((res) => {
        setSlots(res.slots)
        setOfficeZone(res.timezone)
      })
      .catch(() => setFailed(true))
  }, [])

  useEffect(load, [load])

  useEffect(() => {
    if (!slot) return
    heading.current?.focus({ preventScroll: true })
    const card = heading.current?.closest('.cal')
    if (card && card.getBoundingClientRect().top < 90) card.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [slot])

  const days = useMemo(() => groupByDay(slots ?? [], zone), [slots, zone])
  const { columns, cells } = useMemo(() => calendarDays(days), [days])
  const shownDay = days.has(day) ? day : cells.find((key) => days.has(key))
  const officeTime = slot && formatBookingDateTime(slot.start, officeZone)
  const sameTime = !slot || formatBookingDateTime(slot.start, zone) === officeTime

  /** Kept outside the form, so changing the time never clears them. */
  const field = (name: keyof typeof details) => ({
    name,
    className: 'form-input',
    value: details[name],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDetails({ ...details, [name]: event.target.value }),
  })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!slot || busy) return
    setBusy(true)
    setError('')
    try {
      setBooked(
        await createBooking({
          name: details.name.trim(),
          email: details.email.trim(),
          company: details.company.trim() || undefined,
          notes: [`Topic: ${topic}`, details.notes.trim()].filter(Boolean).join('\n').slice(0, 2000),
          start: slot.start,
          source: withCampaign(source),
        }),
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : ''
      if (message.toLowerCase().includes('no longer available')) {
        setError('That time was just taken. Please pick another one.')
        setSlot(null)
        load()
      } else {
        setError(message && message !== 'Failed to fetch' ? message : "That didn't go through. Please try again.")
      }
    } finally {
      setBusy(false)
    }
  }

  if (booked) {
    return (
      <div className="cal">
        <BookingConfirmed booking={{ ...booked, timezone: zone }} email={details.email.trim()} framed={false} />
        {!sameTime && <p className="cal__office">Your email shows the same call as {officeTime}.</p>}
      </div>
    )
  }

  if (failed) {
    return (
      <div className="cal cal--message">
        <h3>The calendar didn't load</h3>
        <p>Try again, or <Link to="/contact" className="link">send us a message</Link>.</p>
        <button type="button" className="btn btn--main" onClick={() => { setFailed(false); load() }}>Try again</button>
      </div>
    )
  }

  if (slots && cells.length === 0) {
    return (
      <div className="cal cal--message">
        <h3>No open times right now</h3>
        <p><Link to="/contact" className="link">Send us a message</Link> and we'll find a time.</p>
      </div>
    )
  }

  if (slot) {
    return (
      <form className="cal" onSubmit={submit}>
        <h3 ref={heading} tabIndex={-1}>Where should we send the meeting link?</h3>
        <div className="cal__picked">
          <ClockIcon />
          <div>
            <b>{formatBookingDateTime(slot.start, zone)}</b>
            {!sameTime && <span>Your email will show {officeTime}</span>}
          </div>
          <button type="button" className="link" disabled={busy} onClick={() => { setSlot(null); setError('') }}>Change</button>
        </div>
        {error && <p className="cal__error" role="alert">{error}</p>}
        <div className="cal__fields">
          <label><span>Your name</span><input {...field('name')} required minLength={2} maxLength={200} autoComplete="name" /></label>
          <label><span>Work email</span><input {...field('email')} type="email" required maxLength={254} autoComplete="email" /></label>
          <label className="is-wide"><span>Firm name <i>(optional)</i></span><input {...field('company')} maxLength={200} autoComplete="organization" /></label>
          <label className="is-wide"><span>Anything we should know? <i>(optional)</i></span><textarea {...field('notes')} rows={2} maxLength={1900} placeholder="For example, how many clients you have" /></label>
        </div>
        <button type="submit" className="btn btn--main cal__submit" disabled={busy}>
          {busy ? 'Booking your call…' : <>Book my free call <ArrowIcon /></>}
        </button>
      </form>
    )
  }

  return (
    <div className="cal" aria-busy={!slots}>
      {error && <p className="cal__error" role="alert">{error}</p>}
      <div className="cal__pick">
        <div>
          <h3>Pick a day</h3>
          <div className="cal__grid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {WEEKDAYS.slice(0, columns).map((name) => <span key={name} className="cal__name" aria-hidden="true">{name}</span>)}
            {slots
              ? cells.map((key, index) => (
                  <button
                    key={key}
                    type="button"
                    disabled={!days.has(key)}
                    aria-pressed={key === shownDay}
                    aria-label={formatDisplayDate(key)}
                    onClick={() => setDay(key)}
                  >
                    {(index === 0 || key.endsWith('-01')) && <small>{formatDisplayDate(key).replace(/^\S+\s|\s?\d+$/g, '')}</small>}
                    {Number(key.slice(8))}
                  </button>
                ))
              : Array.from({ length: 15 }, (_, index) => <span key={index} className="cal__wait" />)}
          </div>
        </div>
        <div>
          <h3>{shownDay ? formatDisplayDate(shownDay) : 'Pick a time'}</h3>
          <div className="cal__times">
            {slots
              ? days.get(shownDay ?? '')?.map((item) => (
                  <button key={item.start} type="button" onClick={() => { setSlot(item); setError('') }}>{timeIn(item.start, zone)}</button>
                ))
              : Array.from({ length: 10 }, (_, index) => <span key={index} className="cal__wait" />)}
          </div>
        </div>
      </div>
      <p className="cal__zone">Times are in your time zone: {formatTimeZoneLabel(zone)}.</p>
    </div>
  )
}
