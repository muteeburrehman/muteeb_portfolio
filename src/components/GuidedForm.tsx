import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AI_REVIEW_NEED } from '../data/aiReview'
import { CONTACT_BUDGETS, CONTACT_NEEDS, CONTACT_TIMELINES, EMAIL, REPLY_NOTE, REPLY_TIME } from '../data/portfolio'
import {
  bookingFieldError,
  formatPhoneE164,
  type BookingDetailsFields,
  type BookingField,
} from '../lib/bookingValidation'
import { sendContactMessage } from '../lib/contactApi'
import { DEFAULT_PHONE_COUNTRY } from '../lib/countryDialCodes'
import { BookingScheduler } from './BookingScheduler'
import { EmailInboxNotice } from './EmailInboxNotice'
import { ArrowIcon, CheckIcon } from './icons'
import { PhoneField } from './PhoneField'

const STEP = { need: 0, problem: 1, when: 2, budget: 3, contact: 4, finish: 5, calendar: 6, sent: 7 } as const
const QUESTION_COUNT = 6

const PROBLEM_MIN = 20
/** The booking notes hold 2000 characters. This leaves room for the other answers. */
const PROBLEM_MAX = 1700

type Answers = { need: string; timeline: string; budget: string } & BookingDetailsFields

const EMPTY: Answers = {
  need: '',
  timeline: '',
  budget: '',
  name: '',
  email: '',
  company: '',
  phoneCountry: DEFAULT_PHONE_COUNTRY,
  phoneNational: '',
  notes: '',
}

const CONTACT_FIELDS: BookingField[] = ['name', 'email', 'company', 'phoneNational']

function contactErrors(answers: Answers) {
  const errors: Partial<Record<BookingField, string>> = {}
  for (const field of CONTACT_FIELDS) {
    const error = bookingFieldError(field, answers)
    if (error) errors[field] = error
  }
  return errors
}

/** The furthest step these answers allow. A reload clears the answers, so it starts again. */
function furthestStep(answers: Answers): number {
  if (!answers.need) return STEP.need
  if (answers.notes.trim().length < PROBLEM_MIN) return STEP.problem
  if (!answers.timeline) return STEP.when
  if (!answers.budget) return STEP.budget
  if (Object.keys(contactErrors(answers)).length > 0) return STEP.contact
  return STEP.sent
}

function Choices({
  options,
  value,
  onChoose,
}: {
  options: readonly string[]
  value: string
  onChoose: (option: string) => void
}) {
  return (
    <div className="guide__choices">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="guide__choice"
          aria-pressed={option === value}
          onClick={() => onChoose(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function Field({ id, label, optional, error, children }: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label} {optional ? <span className="guide__optional">(optional)</span> : null}
      </label>
      {children}
      {error ? <p id={`${id}-error`} className="form-error">{error}</p> : null}
    </div>
  )
}

/** One question at a time, ending in a booked call or a sent message. */
export function GuidedForm({ source, need = '' }: { source: string; need?: string }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [answers, setAnswers] = useState<Answers>({ ...EMPTY, need })
  const [showErrors, setShowErrors] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  const [booked, setBooked] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // The step lives in the browser history, so the phone's Back button goes back one question.
  const requested = Number((location.state as { step?: number } | null)?.step ?? 0)
  const step = Math.min(requested, furthestStep(answers))

  const view = booked ? 'booked' : step
  const lastView = useRef<string | number>(view)
  useEffect(() => {
    if (lastView.current === view) return
    lastView.current = view
    headingRef.current?.focus({ preventScroll: true })
    const top = rootRef.current?.getBoundingClientRect().top ?? 0
    if (top < 80) rootRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [view])

  function goTo(next: number) {
    setShowErrors(false)
    setSendError(null)
    setBooked(false)
    navigate({ search: location.search }, { state: { step: next } })
  }

  function set<K extends keyof Answers>(field: K, value: Answers[K]) {
    setAnswers((prev) => ({ ...prev, [field]: value }))
  }

  function choose(field: 'need' | 'timeline' | 'budget', value: string) {
    set(field, value)
    goTo(step + 1)
  }

  function submitStep(e: FormEvent) {
    e.preventDefault()
    if (furthestStep(answers) > step) {
      goTo(step + 1)
      return
    }
    setShowErrors(true)
    const firstBad = CONTACT_FIELDS.find((field) => bookingFieldError(field, answers))
    const id = step === STEP.problem ? 'guide-problem' : `guide-${firstBad === 'phoneNational' ? 'phone' : firstBad}`
    document.getElementById(id)?.focus()
  }

  const details = `Timeline: ${answers.timeline}\nBudget: ${answers.budget}\n\n${answers.notes.trim()}`
  const person = {
    name: answers.name.trim(),
    email: answers.email.trim(),
    company: answers.company.trim() || undefined,
    phone: formatPhoneE164(answers.phoneCountry, answers.phoneNational),
  }

  async function sendMessage() {
    if (sending) return
    setSending(true)
    setSendError(null)
    try {
      await sendContactMessage({ ...person, topic: answers.need, message: details })
      goTo(STEP.sent)
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Your message was not sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (step === STEP.sent) {
    return (
      <div ref={rootRef} className="guide panel-surface">
        <span className="guide__done"><CheckIcon /></span>
        <h2 ref={headingRef} tabIndex={-1} className="guide__title">Message sent</h2>
        <p className="guide__hint">Thanks, we have your answers. {REPLY_NOTE}</p>
        <EmailInboxNotice email={person.email} />
        <div>
          <button type="button" className="btn btn--line" onClick={() => goTo(STEP.calendar)}>
            Book a call as well
          </button>
        </div>
      </div>
    )
  }

  const errors = showErrors ? contactErrors(answers) : {}
  const problemLength = answers.notes.trim().length
  const problemError =
    showErrors && problemLength < PROBLEM_MIN ? 'Please add a little more, at least 20 characters.' : undefined
  const shownStep = Math.min(step + 1, QUESTION_COUNT)

  const isAiReview = answers.need === AI_REVIEW_NEED
  const title = {
    [STEP.need]: 'What do you need help with?',
    [STEP.problem]: isAiReview ? "What takes up most of your team's time?" : "What's the main problem right now?",
    [STEP.when]: 'When do you need it?',
    [STEP.budget]: "What's your budget?",
    [STEP.contact]: 'How can we reach you?',
    [STEP.finish]: 'What would you like to do next?',
    [STEP.calendar]: 'Pick a time for your call',
  }[step]

  const continueButton = (
    <button type="submit" className="btn btn--main">
      Continue <ArrowIcon className="h-4 w-4" />
    </button>
  )
  const backButton =
    step > STEP.need ? (
      <button type="button" className="btn btn--line" disabled={sending} onClick={() => goTo(step - 1)}>
        Back
      </button>
    ) : null

  return (
    <div ref={rootRef} className="guide panel-surface">
      {booked ? null : (
        <div className="guide__top">
          <p className="guide__count">Step {shownStep} of {QUESTION_COUNT}</p>
          <div className="guide__bar" aria-hidden="true">
            <span style={{ width: `${(shownStep / QUESTION_COUNT) * 100}%` }} />
          </div>
          <h2 ref={headingRef} tabIndex={-1} className="guide__title">{title}</h2>
        </div>
      )}

      {step === STEP.need ? (
        <Choices options={CONTACT_NEEDS} value={answers.need} onChoose={(v) => choose('need', v)} />
      ) : null}
      {step === STEP.when ? (
        <Choices options={CONTACT_TIMELINES} value={answers.timeline} onChoose={(v) => choose('timeline', v)} />
      ) : null}
      {step === STEP.budget ? (
        <>
          <p className="guide__hint">A rough range helps us suggest something that fits. It isn't a commitment.</p>
          <Choices options={CONTACT_BUDGETS} value={answers.budget} onChoose={(v) => choose('budget', v)} />
        </>
      ) : null}

      {step === STEP.need || step === STEP.when || step === STEP.budget ? (
        backButton || furthestStep(answers) > step ? (
          <div className="guide__nav">
            {backButton}
            {furthestStep(answers) > step ? (
              <button type="button" className="btn btn--main" onClick={() => goTo(step + 1)}>
                Continue <ArrowIcon className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        ) : null
      ) : null}

      {step === STEP.problem ? (
        <form className="guide__form" onSubmit={submitStep} noValidate>
          <Field
            id="guide-problem"
            label={isAiReview
              ? 'One or two sentences is enough. What does your business do, and which jobs eat up the week?'
              : 'One or two sentences is enough. What is slow, broken or missing?'}
            error={problemError}
          >
            <textarea
              id="guide-problem"
              className="form-input form-textarea"
              rows={5}
              maxLength={PROBLEM_MAX}
              value={answers.notes}
              onChange={(e) => set('notes', e.target.value)}
              aria-invalid={problemError ? true : undefined}
              aria-describedby={problemError ? 'guide-problem-error' : undefined}
            />
          </Field>
          <div className="guide__nav">{backButton}{continueButton}</div>
        </form>
      ) : null}

      {step === STEP.contact ? (
        <form className="guide__form" onSubmit={submitStep} noValidate>
          <div className="guide__pair">
            <Field id="guide-name" label="Name" error={errors.name}>
              <input
                id="guide-name"
                className="form-input"
                autoComplete="name"
                maxLength={200}
                value={answers.name}
                onChange={(e) => set('name', e.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'guide-name-error' : undefined}
              />
            </Field>
            <Field id="guide-email" label="Email" error={errors.email}>
              <input
                id="guide-email"
                type="email"
                className="form-input"
                autoComplete="email"
                maxLength={254}
                value={answers.email}
                onChange={(e) => set('email', e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'guide-email-error' : undefined}
              />
            </Field>
          </div>
          <Field id="guide-company" label="Company" optional error={errors.company}>
            <input
              id="guide-company"
              className="form-input"
              autoComplete="organization"
              maxLength={200}
              value={answers.company}
              onChange={(e) => set('company', e.target.value)}
            />
          </Field>
          <Field id="guide-phone" label="Phone" optional>
            <PhoneField
              id="guide-phone"
              country={answers.phoneCountry}
              national={answers.phoneNational}
              onCountryChange={(code) => set('phoneCountry', code)}
              onNationalChange={(value) => set('phoneNational', value)}
              error={errors.phoneNational}
              inputClass="form-input"
            />
          </Field>
          <div className="guide__nav">{backButton}{continueButton}</div>
        </form>
      ) : null}

      {step === STEP.finish ? (
        <>
          <div className="guide__choices">
            <button type="button" className="guide__choice" disabled={sending} onClick={() => goTo(STEP.calendar)}>
              <b>Book a free call</b>
              <span>30 minutes by video. You pick the time next.</span>
            </button>
            <button type="button" className="guide__choice" disabled={sending} onClick={sendMessage}>
              <b>{sending ? 'Sending…' : 'Just send my message'}</b>
              <span>We reply by email, {REPLY_TIME}.</span>
            </button>
          </div>
        </>
      ) : null}

      {step === STEP.calendar ? (
        <BookingScheduler
          source={source}
          lead={{ ...person, notes: `Needs: ${answers.need}\n${details}` }}
          onBooked={() => setBooked(true)}
        />
      ) : null}

      {sendError ? (
        <p className="form-error-box" role="alert">
          {sendError} <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
        </p>
      ) : null}

      {step === STEP.finish || (step === STEP.calendar && !booked) ? (
        <div className="guide__nav">
          {backButton}
          {step === STEP.calendar ? (
            <button type="button" className="link" disabled={sending} onClick={sendMessage}>
              {sending ? 'Sending…' : 'No time that suits you? Send a message instead'}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
