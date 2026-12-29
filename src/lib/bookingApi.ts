const BOOKING_BASE = (
  (import.meta.env.VITE_BOOKING_API_URL as string | undefined)?.trim() || '/api/booking'
).replace(/\/$/, '')

function bookingPath(path: string): string {
  return `${BOOKING_BASE}${path.startsWith('/') ? path : `/${path}`}`
}

export type BookingConfig = {
  timezone: string
  slot_duration_minutes: number
  min_notice_hours: number
  max_days_ahead: number
  meeting_provider: string
}

export type BookingSlot = {
  start: string
  end: string
  label: string
}

export type SlotsResponse = {
  timezone: string
  slots: BookingSlot[]
}

export type BookingResult = {
  ok: boolean
  booking_id: string
  start: string
  end: string
  timezone: string
  meeting_link: string
  cancel_url: string
  detail: string
}

export type BookingManagePreview = {
  booking_id: string
  name: string
  email: string
  starts_at: string
  ends_at: string
  status: string
  meeting_link: string | null
}

export type CancelBookingPayload = {
  token?: string
  booking_id?: string
  email?: string
}

export type CancelBookingResult = {
  ok: boolean
  detail: string
  freed_slot: string | null
}

async function parseError(res: Response): Promise<string> {
  try {
    const body = await res.json()
    if (body && typeof body.detail === 'string') return body.detail
    if (body && Array.isArray(body.detail) && body.detail[0]?.msg) return body.detail[0].msg
  } catch {
    /* ignore */
  }
  return res.statusText || 'Request failed'
}

export async function fetchBookingConfig(): Promise<BookingConfig> {
  const res = await fetch(bookingPath('/config'))
  if (!res.ok) throw new Error(await parseError(res))
  return res.json()
}

export async function fetchSlots(from: string, to: string): Promise<SlotsResponse> {
  const params = new URLSearchParams({ from, to })
  const res = await fetch(`${bookingPath('/slots')}?${params}`)
  if (!res.ok) throw new Error(await parseError(res))
  return res.json()
}

export async function fetchBookingManage(token: string): Promise<BookingManagePreview> {
  const params = new URLSearchParams({ token })
  const res = await fetch(`${bookingPath('/manage')}?${params}`)
  if (!res.ok) throw new Error(await parseError(res))
  return res.json()
}

export async function cancelBooking(payload: CancelBookingPayload): Promise<CancelBookingResult> {
  const res = await fetch(bookingPath('/cancel'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(await parseError(res))
  return res.json()
}

export type CreateBookingPayload = {
  name: string
  email: string
  start: string
  company?: string
  phone?: string
  notes?: string
  source?: string
}

/** The visitor's own time zone. Undefined on the rare browser that won't say. */
export const visitorZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || undefined

/** Sends the visitor's time zone, so the page and their emails show the same time. */
export async function createBooking(payload: CreateBookingPayload): Promise<BookingResult> {
  const res = await fetch(bookingPath('/'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, timezone: visitorZone() }),
  })
  if (!res.ok) throw new Error(await parseError(res))
  const booked: BookingResult = await res.json()
  return { ...booked, timezone: visitorZone() ?? booked.timezone }
}

/** Adds the ad's campaign labels, when the link had any, e.g. "tax_intake/meta/w2-ad". */
export function withCampaign(source: string) {
  const params = new URLSearchParams(window.location.search)
  return [source, params.get('utm_source'), params.get('utm_campaign')].filter(Boolean).join('/').slice(0, 100)
}

/** Calendar date (YYYY-MM-DD) for an instant in the given time zone. */
export function formatDateKeyInTimeZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

/** The clock time of an instant in a time zone, e.g. "9:30 AM". */
export const timeIn = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date(iso))

/** Open times grouped by day, as the visitor's own clock and calendar show them. */
export function groupByDay(slots: BookingSlot[], timeZone: string) {
  const days = new Map<string, BookingSlot[]>()
  for (const slot of slots) {
    const key = formatDateKeyInTimeZone(new Date(slot.start), timeZone)
    days.set(key, [...(days.get(key) ?? []), slot])
  }
  return days
}

export function formatDisplayDate(isoDate: string, timeZone?: string): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  const ref = new Date(Date.UTC(y, m - 1, d, 12, 0, 0))
  return new Intl.DateTimeFormat(undefined, {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(ref)
}

export function formatTimeZoneLabel(timeZone: string): string {
  try {
    const label = new Intl.DateTimeFormat(undefined, {
      timeZone,
      timeZoneName: 'long',
    })
      .formatToParts(new Date())
      .find((part) => part.type === 'timeZoneName')?.value
    return label ?? timeZone.replace(/_/g, ' ')
  } catch {
    return timeZone.replace(/_/g, ' ')
  }
}

/** Full date + time in the given time zone. */
export function formatBookingDateTime(isoStart: string, timeZone: string): string {
  const start = new Date(isoStart)
  const datePart = new Intl.DateTimeFormat(undefined, {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(start)
  const timePart = new Intl.DateTimeFormat(undefined, {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(start)
  const tzPart = new Intl.DateTimeFormat(undefined, {
    timeZone,
    timeZoneName: 'short',
  })
    .formatToParts(start)
    .find((part) => part.type === 'timeZoneName')?.value
  return tzPart ? `${datePart} at ${timePart} ${tzPart}` : `${datePart} at ${timePart}`
}
