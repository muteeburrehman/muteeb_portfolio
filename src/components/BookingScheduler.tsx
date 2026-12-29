import type { CountryCode } from 'libphonenumber-js'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  createBooking,
  fetchBookingConfig,
  fetchSlots,
  formatBookingDateTime,
  formatDateKeyInTimeZone,
  formatDisplayDate,
  formatTimeZoneLabel,
  groupByDay,
  timeIn,
  visitorZone,
  withCampaign,
  type BookingConfig,
  type BookingResult,
  type BookingSlot,
} from '../lib/bookingApi'
import {
  bookingFieldError,
  formatPhoneE164,
  validateBookingDetails,
  type BookingDetailsFields,
  type BookingField,
} from '../lib/bookingValidation'
import { DEFAULT_PHONE_COUNTRY } from '../lib/countryDialCodes'
import { BookingConfirmed } from './BookingConfirmed'
import { ArrowIcon } from './icons'
import { PhoneField } from './PhoneField'

type Step = 'date' | 'time' | 'details' | 'done'

const inputClass = 'form-input'

/** Details the visitor already gave, so the calendar only asks for a time. */
export type BookingLead = { name: string; email: string; company?: string; phone?: string; notes: string }

type BookingSchedulerProps = {
  /** Added to the top of the notes, so the booking email shows what the call is about. */
  topic?: string
  source?: string
  lead?: BookingLead
  onBooked?: () => void
}

export function BookingScheduler({
  topic,
  source = 'book_page',
  lead,
  onBooked,
}: BookingSchedulerProps) {
  const [config, setConfig] = useState<BookingConfig | null>(null)
  const [configLoading, setConfigLoading] = useState(true)
  const [step, setStep] = useState<Step>('date')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null)
  const [slots, setSlots] = useState<BookingSlot[] | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<BookingResult | null>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(DEFAULT_PHONE_COUNTRY)
  const [phoneNational, setPhoneNational] = useState('')
  const [notes, setNotes] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<BookingField, string>>>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const detailsState = useMemo<BookingDetailsFields>(
    () => ({
      name,
      email,
      company,
      phoneCountry,
      phoneNational,
      notes,
    }),
    [name, email, company, phoneCountry, phoneNational, notes],
  )

  function updateDetailField<K extends BookingField>(field: K, value: BookingDetailsFields[K]) {
    const next: BookingDetailsFields = { ...detailsState, [field]: value }
    if (field === 'name') setName(value as string)
    if (field === 'email') setEmail(value as string)
    if (field === 'company') setCompany(value as string)
    if (field === 'phoneCountry') setPhoneCountry(value as CountryCode)
    if (field === 'phoneNational') setPhoneNational(value as string)
    if (field === 'notes') setNotes(value as string)

    setFieldErrors((prev) => {
      const shouldRevalidate = submitAttempted || field in prev
      if (!shouldRevalidate) return prev
      const err = bookingFieldError(field, next)
      if (!err) {
        const rest = { ...prev }
        delete rest[field]
        return rest
      }
      return { ...prev, [field]: err }
    })
  }

  useEffect(() => {
    fetchBookingConfig()
      .then(setConfig)
      .catch(() =>
        setError(
          "Online booking isn't available right now. Please send us a message instead.",
        ),
      )
      .finally(() => setConfigLoading(false))
  }, [])

  /** The visitor's own time zone, so nobody has to convert the times. */
  const zone = useMemo(() => visitorZone() ?? config?.timezone ?? 'America/New_York', [config])
  const days = useMemo(() => groupByDay(slots ?? [], zone), [slots, zone])

  const loadSlots = useCallback(() => {
    if (!config) return
    const day = (ahead: number) =>
      formatDateKeyInTimeZone(new Date(Date.now() + ahead * 86_400_000), config.timezone)
    fetchSlots(day(0), day(config.max_days_ahead))
      .then((res) => setSlots(res.slots))
      .catch(() => setError("Online booking isn't available right now. Please send us a message instead."))
  }, [config])

  useEffect(loadSlots, [loadSlots])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedSlot) return
    if (!lead) {
      setSubmitAttempted(true)
      const validationErrors = validateBookingDetails(detailsState)
      setFieldErrors(validationErrors)
      if (Object.keys(validationErrors).length > 0) {
        setError('Please fix the highlighted fields.')
        return
      }
    }

    const details = lead ?? {
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      phone: formatPhoneE164(phoneCountry, phoneNational),
      notes: [topic && `Topic: ${topic}`, notes.trim()].filter(Boolean).join('\n'),
    }

    setSubmitting(true)
    setError(null)
    try {
      const booked = await createBooking({
        ...details,
        start: selectedSlot.start,
        notes: details.notes.slice(0, 2000) || undefined,
        source: withCampaign(source),
      })
      setResult(booked)
      setStep('done')
      onBooked?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Booking failed'
      if (msg.toLowerCase().includes('no longer available')) {
        setError('That time was just taken. Please pick another one.')
        setSelectedSlot(null)
        setStep('date')
        loadSlots()
      } else {
        setError(msg)
      }
    } finally {
      setSubmitting(false)
    }
  }

  const stepIndex = ['date', 'time', 'details'].indexOf(step)
  const recipient = lead ? lead.email : email.trim()

  if (step === 'done' && result) {
    return <BookingConfirmed booking={result} email={recipient} framed={!lead} />
  }

  return (
    <div className={lead ? 'relative' : 'panel-surface relative p-4 sm:p-8'}>
      {submitting && (
        <div className="booking-submitting" role="status" aria-live="polite">
          <div className="booking-submitting__card">
            <div className="booking-submitting__spinner" aria-hidden="true" />
            <p className="booking-submitting__title">Booking your call</p>
            <p className="booking-submitting__text">This takes a few seconds. Please keep this page open.</p>
          </div>
        </div>
      )}
      {lead ? null : (
      <div className="mb-6 flex flex-wrap gap-2" aria-label="Booking progress">
        {(['date', 'time', 'details'] as const).map((s, i) => (
          <span
            key={s}
            className={`rounded-md border px-3 py-1 text-sm ${
              step === s
                ? 'border-accent bg-accent/10 text-accent'
                : stepIndex > i
                  ? 'border-border bg-bg-off text-muted'
                  : 'border-border text-muted'
            }`}
          >
            {i + 1}. {s === 'date' ? 'Date' : s === 'time' ? 'Time' : 'Details'}
          </span>
        ))}
      </div>
      )}

      {error && (
        <div
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {error}
          {!lead && error.includes('Online booking') && (
            <span className="mt-2 block">
              <Link to="/contact" className="font-medium underline">
                Send project details instead →
              </Link>
            </span>
          )}
        </div>
      )}

      {configLoading && (
        <p className="text-sm text-muted">Loading available times…</p>
      )}

      {!configLoading && config && step === 'date' && (
        <div>
          <p className="mb-2 max-w-none text-sm text-muted">
            Pick a day for your {config.slot_duration_minutes}-minute video call. Times are in your time zone:{' '}
            <strong className="text-text-primary">{formatTimeZoneLabel(zone)}</strong>.
          </p>
          {lead ? null : (
            <p className="mb-4 max-w-none text-xs text-muted">
              None of these days work?{' '}
              <Link to="/contact" className="font-medium text-accent hover:underline">
                Send us a message
              </Link>{' '}
              and we&apos;ll arrange a time.
            </p>
          )}
          {!slots ? (
            error ? null : <p className="text-sm text-muted">Loading available times…</p>
          ) : days.size === 0 ? (
            <p className="text-sm text-muted">
              There are no open times right now.{' '}
              <Link to="/contact" className="font-medium text-accent hover:underline">Send us a message</Link>{' '}
              and we&apos;ll find one.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {[...days.keys()].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                    selectedDate === d
                      ? 'border-accent bg-accent/10 font-medium text-accent'
                      : 'border-border bg-bg-off text-text-primary hover:border-accent/40'
                  }`}
                  onClick={() => {
                    setSelectedDate(d)
                    setSelectedSlot(null)
                    setStep('time')
                    setError(null)
                  }}
                >
                  {formatDisplayDate(d)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 'time' && selectedDate && (
        <div>
          <button
            type="button"
            className="mb-4 text-sm text-muted hover:text-accent"
            onClick={() => setStep('date')}
          >
            ← Change date
          </button>
          <p className="mb-4 text-sm text-muted">
            {formatDisplayDate(selectedDate)}. Times are in {formatTimeZoneLabel(zone)}.
          </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {days.get(selectedDate)?.map((slot) => (
                <button
                  key={slot.start}
                  type="button"
                  className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-sm transition-all ${
                    selectedSlot?.start === slot.start
                      ? 'border-accent bg-accent/10 font-medium text-accent'
                      : 'border-border bg-bg-off text-text-primary hover:border-accent/50'
                  }`}
                  onClick={() => {
                    setSelectedSlot(slot)
                    setStep('details')
                    setError(null)
                  }}
                >
                  {timeIn(slot.start, zone)}
                </button>
              ))}
            </div>
        </div>
      )}

      {step === 'details' && selectedSlot && selectedDate && (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <button
            type="button"
            className="text-sm text-muted hover:text-accent"
            onClick={() => {
              setStep('time')
              setError(null)
            }}
          >
            ← Change time
          </button>
          <p className="text-sm font-medium text-text-primary">
            {formatBookingDateTime(selectedSlot.start, zone)}
          </p>

          {lead ? (
            <p className="text-sm text-muted">
              {lead.name}, {lead.email}
            </p>
          ) : (
          <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-name" className="block text-sm font-medium text-text-primary">
                Name <span className="text-accent">*</span>
              </label>
              <input
                id="booking-name"
                className={`${inputClass} mt-1.5 ${fieldErrors.name ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
                value={name}
                onChange={(e) => updateDetailField('name', e.target.value)}
                autoComplete="name"
                maxLength={200}
                aria-invalid={fieldErrors.name ? true : undefined}
              />
              {fieldErrors.name && (
                <p className="mt-1.5 text-xs text-red-700">{fieldErrors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="booking-email" className="block text-sm font-medium text-text-primary">
                Email <span className="text-accent">*</span>
              </label>
              <input
                id="booking-email"
                className={`${inputClass} mt-1.5 ${fieldErrors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
                type="email"
                value={email}
                onChange={(e) => updateDetailField('email', e.target.value)}
                autoComplete="email"
                maxLength={254}
                aria-invalid={fieldErrors.email ? true : undefined}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="booking-company" className="block text-sm font-medium text-text-primary">
              Company <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="booking-company"
              className={`${inputClass} mt-1.5 ${fieldErrors.company ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
              value={company}
              onChange={(e) => updateDetailField('company', e.target.value)}
              autoComplete="organization"
              maxLength={200}
            />
            {fieldErrors.company && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.company}</p>
            )}
          </div>
          <div>
            <label htmlFor="booking-phone" className="block text-sm font-medium text-text-primary">
              Phone <span className="font-normal text-muted">(optional)</span>
            </label>
            <PhoneField
              country={phoneCountry}
              national={phoneNational}
              onCountryChange={(code) => updateDetailField('phoneCountry', code)}
              onNationalChange={(value) => updateDetailField('phoneNational', value)}
              error={fieldErrors.phoneNational}
              disabled={submitting}
              inputClass={inputClass}
            />
          </div>
          <div>
            <label htmlFor="booking-notes" className="block text-sm font-medium text-text-primary">
              What should we discuss?{' '}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="booking-notes"
              className={`${inputClass} mt-1.5 resize-none ${fieldErrors.notes ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
              rows={4}
              value={notes}
              onChange={(e) => updateDetailField('notes', e.target.value)}
              placeholder="Brief project context, timeline, goals…"
              maxLength={2000}
            />
            {fieldErrors.notes ? (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.notes}</p>
            ) : null}
            <div className="mt-1 flex justify-end text-xs text-muted">
              <span>{notes.length}/2000</span>
            </div>
          </div>
          </>
          )}

          <div className="booking-submit">
            <p className="booking-submit__hint max-w-none text-sm text-muted">
              You&apos;ll see how to join and how to cancel on the next screen, and get them by email.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary booking-submit__btn w-full justify-center"
            >
              {submitting ? 'Confirming your booking…' : 'Confirm booking'}
              {!submitting && <ArrowIcon className="h-4 w-4" />}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
