import { useRef, useState, type FormEvent } from 'react'
import { preconnect } from 'react-dom'
import { SAMPLE_FORMS, TAX_UPLOAD_URL, type SampleForm } from '../data/taxDemo'
import { drawSampleForm } from '../lib/sampleForm'
import { TaxPaper } from './TaxPaper'
import { ArrowIcon, CheckIcon, CloseIcon } from './icons'

type Reply = { state: string; title: string; message?: string; checklist?: { label: string; status: string }[] }

const FAILED: Reply = {
  state: 'error',
  title: "That didn't go through",
  message: 'Nothing is wrong on your side. Please try again in a minute.',
}

/** The sheet is updated just after the reply, so the next form waits until that is done. */
const NEXT_FORM_MS = 4000

/** Sends a sample form to the real workflow. Only the fictional forms can be sent. */
export function TaxDemoTry() {
  const [form, setForm] = useState<SampleForm>(SAMPLE_FORMS[0])
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [reply, setReply] = useState<Reply | null>(null)
  const [resting, setResting] = useState(false)
  const viewer = useRef<HTMLDialogElement>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (busy || resting) return
    setBusy(true)
    setReply(null)
    try {
      const body = new FormData()
      body.append('Email', email.trim().toLowerCase())
      body.append('File', await drawSampleForm(form), 'document.jpg')
      const response = await fetch(TAX_UPLOAD_URL, { method: 'POST', body, signal: AbortSignal.timeout(60_000) })
      const data: Reply = await response.json()
      if (!response.ok || !data.title) throw new Error('bad reply')
      setReply(data)
      setResting(true)
      setTimeout(() => setResting(false), NEXT_FORM_MS)
      const sent = SAMPLE_FORMS.indexOf(form)
      if (data.state === 'received') setForm(SAMPLE_FORMS[(sent + 1) % SAMPLE_FORMS.length])
    } catch {
      setReply(FAILED)
    } finally {
      setBusy(false)
    }
  }

  const items = reply?.checklist ?? []

  return (
    <form className={busy ? 'try is-busy' : 'try'} onSubmit={submit} onFocus={() => preconnect(new URL(TAX_UPLOAD_URL).origin)}>
      <fieldset disabled={busy}>
        <legend>1. Pick a sample form</legend>
        <div className="try__forms">
          {SAMPLE_FORMS.map((item) => (
            <label key={item.id} className={item === form ? 'is-on' : undefined}>
              <input type="radio" name="form" className="sr-only" checked={item === form} onChange={() => setForm(item)} />
              <span className="try__pic"><TaxPaper form={item} /></span>
              <b>{item.id}</b>
            </label>
          ))}
        </div>
        <button type="button" className="try__view" onClick={() => viewer.current?.showModal()}>View the {form.id} full size</button>
      </fieldset>
      <dialog ref={viewer} className="viewer" aria-label={`Sample ${form.id}`} onClick={(event) => event.target === event.currentTarget && viewer.current?.close()}>
        <div className="viewer__box">
          <div className="viewer__bar">
            <div className="viewer__tabs" role="group" aria-label="Sample forms">
              {SAMPLE_FORMS.map((item) => (
                <button key={item.id} type="button" aria-pressed={item === form} onClick={() => setForm(item)}>{item.id}</button>
              ))}
            </div>
            <button type="button" className="viewer__close" aria-label="Close" onClick={() => viewer.current?.close()}><CloseIcon /></button>
          </div>
          <TaxPaper form={form} />
          <p>Made-up name and numbers. The AI gets a photo with these same details.</p>
        </div>
      </dialog>
      <label className="try__email">
        <span>2. Where should we send the receipt?</span>
        <input type="email" required maxLength={254} autoComplete="email" placeholder="you@yourfirm.com" value={email} disabled={busy} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <button type="submit" className="btn btn--main" disabled={busy || resting}>
        {busy ? `AI is reading the ${form.id}…` : <>Send it to the AI <ArrowIcon /></>}
      </button>
      <p className="fine">
        {busy ? 'It reads the form, checks the name and year, then files the photo. Usually 10 to 20 seconds.' : <>You'll get a receipt and up to two follow-ups. <a href="/privacy#tax-demo">Privacy</a></>}
      </p>
      <div role="status">
        {reply && (
          <div className={reply.state === 'received' ? 'try__reply is-ok' : 'try__reply'}>
            <b>{reply.title}</b>
            <p>{reply.message}</p>
            {items.length > 0 && (
              <ul>
                {items.map(({ label, status }) => (
                  <li key={label} className={status === 'Received' ? 'is-done' : undefined}>
                    {status === 'Received' && <CheckIcon className="h-4 w-4" />}{label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </form>
  )
}
