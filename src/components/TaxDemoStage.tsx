import { useEffect, useRef, useState } from 'react'
import { SAMPLE_FORMS, TRACKER_CLIENTS } from '../data/taxDemo'
import { useInView } from '../hooks/useInView'
import { TaxPaper } from './TaxPaper'
import { CheckIcon, DatabaseIcon, MailIcon, RefreshIcon } from './icons'

const READ_MS = 2200

/** Example walkthrough: the client's phone and the firm's sheet, moving together. Nothing is sent. */
export function TaxDemoStage() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const sheet = useRef<HTMLDivElement>(null)
  const touched = useRef(false)
  const [sent, setSent] = useState(0)
  const [phase, setPhase] = useState<'ready' | 'reading' | 'done'>('ready')
  const total = SAMPLE_FORMS.length
  const form = SAMPLE_FORMS[phase === 'done' ? sent - 1 : Math.min(sent, total - 1)]

  // Plays the first form by itself, so visitors who only look still see what happens.
  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      if (!touched.current) setPhase('reading')
    }, 2600)
    return () => clearTimeout(timer)
  }, [inView])

  useEffect(() => {
    if (phase !== 'reading') return
    const timer = setTimeout(() => {
      setSent((count) => count + 1)
      setPhase('done')
      if (touched.current && window.innerWidth < 900) sheet.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, READ_MS)
    return () => clearTimeout(timer)
  }, [phase])

  const shoot = () => {
    touched.current = true
    setPhase('reading')
  }
  const next = () => {
    touched.current = true
    if (sent === total) setSent(0)
    setPhase('ready')
  }

  const rows: [string, ...boolean[]][] = [
    ['Jordan Ellis', ...SAMPLE_FORMS.map((_, index) => index < sent)],
    ...TRACKER_CLIENTS.map(([name, ...got]): [string, ...boolean[]] => [name, ...got]),
  ]

  return (
    <div ref={ref} className="stage">
      <figure className="stage__side">
        <figcaption>1. Your client snaps a photo</figcaption>
        <div className="phone">
          <div className="phone__screen">
            <p className="phone__bar"><span>NT</span>Northwind Tax Co.</p>
            {phase === 'done' ? (
              <div className="phone__done">
                <span className="phone__tick"><CheckIcon className="h-9 w-9" /></span>
                <b>{sent === total ? 'All set, Jordan!' : 'Got it, Jordan!'}</b>
                <ul>
                  {SAMPLE_FORMS.map(({ id }, index) => (
                    <li key={id} className={index < sent ? 'is-done' : undefined}>
                      <span>{index < sent && <CheckIcon className="h-4 w-4" />}</span>{id}
                      <em>{index < sent ? 'Received' : 'Needed'}</em>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={next}>
                  {sent === total ? <><RefreshIcon />Start again</> : 'Send the next form'}
                </button>
              </div>
            ) : (
              <div className={`phone__cam${phase === 'reading' ? ' is-reading' : ''}`}>
                <div className="phone__view" key={form.id}><TaxPaper form={form} /><span className="phone__scan" /></div>
                <p role="status">{phase === 'reading' ? `Reading your ${form.id}…` : `Tap to photograph your ${form.id}`}</p>
                <button type="button" className="phone__shutter" onClick={shoot} disabled={phase === 'reading'}>
                  <span /><span className="sr-only">Take the photo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </figure>

      <figure className="stage__side stage__firm" ref={sheet}>
        <figcaption>2. Your tracker updates itself</figcaption>
        <div className="gs">
          <p className="gs__bar">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="#1d9d61" d="M5 2h10l5 5v15H5z" /><path fill="#8fe3bf" d="M15 2l5 5h-5z" /><path stroke="#fff" strokeWidth="1.5" fill="none" d="M8.5 11h8v7h-8zM8.5 14.5h8M12.5 11v7" /></svg>
            <b>Client tracker 2026</b><span>Google Sheet</span>
          </p>
          <table>
            <thead><tr><th>Client</th>{SAMPLE_FORMS.map(({ id }) => <th key={id}>{id}</th>)}<th>Status</th></tr></thead>
            <tbody>
              {rows.map(([name, ...got], row) => {
                const left = got.filter((ok) => !ok).length
                return (
                  <tr key={name} className={row ? undefined : 'is-you'}>
                    <th scope="row">{name}</th>
                    {got.map((ok, index) => (
                      <td key={index}>
                        <span key={String(ok)} className={ok ? 'gs__chip is-done' : 'gs__chip'}>
                          <span className="gs__word">{ok ? 'Received' : 'Needed'}</span>
                          <span className="gs__mark" aria-hidden="true">{ok ? <CheckIcon className="h-4 w-4" /> : '–'}</span>
                        </span>
                      </td>
                    ))}
                    <td className={left ? 'gs__wait' : 'gs__full'}>{left ? `${left} left` : 'Done'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <ul className="stage__log">
          <li className={sent ? 'is-on' : undefined}>
            <DatabaseIcon /><span><b>Saved to Google Drive</b>{sent ? `2026 ${SAMPLE_FORMS[sent - 1].id} - Jordan Ellis.jpg` : 'Named and filed for you'}</span>
          </li>
          <li className={sent ? 'is-on' : undefined}>
            <MailIcon /><span><b>{sent === total ? 'Your office gets an email' : 'Receipt emailed to Jordan'}</b>{sent === total ? 'Jordan has sent everything' : "Lists what's still missing"}</span>
          </li>
        </ul>
      </figure>
    </div>
  )
}
