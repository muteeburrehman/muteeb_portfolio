import { useEffect, useState } from 'react'
import { TAX_SCREENS } from '../data/taxIntake'
import { useInView } from '../hooks/useInView'
import { CheckIcon, InboxIcon, MailIcon } from './icons'

const SCENE_MS = 6000

function UploadScene() {
  return (
    <>
      <p className="tis__title">Upload a document</p>
      <p className="tis__label">Email address</p>
      <p className="tis__field"><MailIcon /><span className="tis__typed">jordan.ellis@example.com</span></p>
      <p className="tis__label">Photo of your document</p>
      <div className="tis__drop">
        <div className="tis__form">
          <p><b>W-2</b><span>Wage and Tax Statement</span><b>2026</b></p>
          <div>
            <span><i>Employee</i>Jordan Ellis</span>
            <span><i>SSN</i>XXX-XX-XXXX</span>
            <span><i>Employer</i>Brightline Logistics Inc.</span>
            <span><i>Sample</i>Not a real form</span>
          </div>
          <span className="tis__scan" />
        </div>
        <span className="tis__found"><CheckIcon className="h-4 w-4" />W-2 recognized</span>
      </div>
      <p className="tis__send">Send securely</p>
    </>
  )
}

const CHECKLIST = [
  ['W-2', 'Just received'],
  ['1099-INT', 'Needed'],
  ['1098 mortgage statement', 'Needed'],
] as const

function ResultScene() {
  return (
    <div className="tis__result">
      <span className="tis__tick"><CheckIcon className="h-9 w-9" /></span>
      <p className="tis__title">Got it, Jordan!</p>
      <p className="tis__sub">We received your W-2 from Brightline Logistics Inc.</p>
      <p className="tis__count"><b>Your documents</b><span>1 of 3</span></p>
      <span className="tis__bar"><span /></span>
      <ul>
        {CHECKLIST.map(([name, status], index) => (
          <li key={name}>
            <span className={index ? 'tis__dot' : 'tis__dot is-done'}>{index ? null : <CheckIcon className="h-4 w-4" />}</span>
            {name}
            <span className={index ? 'tis__pill' : 'tis__pill is-done'}>{status}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const TRACKER = [
  ['Marcus Lee', 'Received', 'N/A', 'Needed'],
  ['Jordan Ellis', 'Received', 'Needed', 'Needed'],
  ['Priya Okafor', 'Received', 'Received', 'Received'],
] as const

function FirmScene() {
  return (
    <>
      <p className="tis__title">Client tracker</p>
      <div className="tis__table">
        <p><span>Client</span><span>W-2</span><span>1099-INT</span><span>1098</span></p>
        {TRACKER.map(([name, ...cells]) => (
          <p key={name} className={name === 'Jordan Ellis' ? 'is-new' : undefined}>
            <b>{name}</b>
            {cells.map((cell, index) => (
              <span key={index}><span className={`tis__pill${cell === 'Received' ? ' is-done' : ''}`}>{cell}</span></span>
            ))}
          </p>
        ))}
      </div>
      <p className="tis__label">What else happened</p>
      <ul className="tis__log">
        <li><InboxIcon /><span><b>Saved to Drive › Jordan Ellis</b>2026 W-2 - Jordan Ellis.jpg</span></li>
        <li><MailIcon /><span><b>Receipt emailed to the client</b>Lists what they still need to send</span></li>
      </ul>
    </>
  )
}

const SCENES = [UploadScene, ResultScene, FirmScene]

/** Large animated walkthrough. It moves on by itself until the visitor picks a step or points at it. */
export function TaxIntakeShowcase() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const Scene = SCENES[active]
  const running = inView && auto

  useEffect(() => {
    if (!running || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setActive((active + 1) % SCENES.length), SCENE_MS)
    return () => clearTimeout(timer)
  }, [active, running])

  const stop = () => setAuto(false)

  return (
    <div ref={ref} className={`tis${running ? ' is-running' : ''}`}>
      <ol className="tis__steps">
        {TAX_SCREENS.map(({ caption }, index) => (
          <li key={caption}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                stop()
                setActive(index)
              }}
            >
              <span aria-hidden="true">{index + 1}</span>
              {caption}
            </button>
          </li>
        ))}
      </ol>
      <div className="tis__stage" onPointerEnter={(event) => event.pointerType === 'mouse' && stop()}>
        {/* The key restarts the scene's animation each time it is shown. */}
        <div key={active} className={inView ? 'tis__card is-playing' : 'tis__card'} role="img" aria-label={TAX_SCREENS[active].alt}>
          <Scene />
        </div>
      </div>
    </div>
  )
}
