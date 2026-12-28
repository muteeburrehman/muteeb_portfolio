import { TaxDemoLink } from '../components/TaxDemoLink'
import { TaxDemoStage } from '../components/TaxDemoStage'
import { TaxIntakeBar } from '../components/TaxIntakeBar'
import { TaxIntakeBooking } from '../components/TaxIntakeBooking'
import { TaxIntakeSetup } from '../components/TaxIntakeSetup'
import { ArrowIcon, CheckIcon, ChevronDownIcon, MailIcon } from '../components/icons'
import { Reveal } from '../components/ui/Reveal'
import { TAX_AFTER, TAX_BEFORE, TAX_CHECKS, TAX_DONE_FOR_YOU, TAX_FAQ, TAX_STEPS, TAX_TRUST } from '../data/taxIntake'
import { useInView } from '../hooks/useInView'
import { useTaxFilesFree } from '../hooks/useTaxFilesFree'
import '../styles/tax-intake.css'
import '../styles/tax-demo.css'

/** Camera, scan, folder, table. Same order as TAX_STEPS. */
const STEP_ICONS = [
  'M4 8h3l1.5-2.5h7L17 8h3v11H4zM12 16.5a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z',
  'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 10h8M8 14h5',
  'M3.5 18.5v-13h6l2 2.5h9v10.5z',
  'M4 5h16v14H4zM4 10h16M10 10v9M13 14.6l1.4 1.4 2.8-2.8',
]

export function TaxIntakePage() {
  const { ref: stepsRef, inView: stepsInView } = useInView<HTMLOListElement>()
  const filesFree = useTaxFilesFree()

  return (
    <div className="ti">
      <section className="td__hero ti__top">
        <div className="wrap">
          <div className="ti__copy">
            <p className="ti__eyebrow">{filesFree ? 'Free setup files until January 31' : 'For tax pros'}</p>
            <h1>Stop chasing clients for <mark>W-2s.</mark></h1>
            <p>Send one link. Clients snap a photo. <b>AI reads it, files it and shows what's still missing.</b></p>
            <div id="ti-actions" className="actions">
              <TaxDemoLink className="btn btn--main">Try the live demo <ArrowIcon /></TaxDemoLink>
            </div>
            <p className="ti__easy">No account needed. Sample forms included.</p>
          </div>
          <div className="ti__float" aria-hidden="true">
            <em>Without it</em>
            {TAX_BEFORE.map(([title, text]) => <p key={title}><MailIcon /><span><b>{title}</b>{text}</span></p>)}
          </div>
          <div className="ti__float ti__float--after" aria-hidden="true">
            <em>With it</em>
            {TAX_AFTER.map(([title, text]) => <p key={title}><CheckIcon /><span><b>{title}</b>{text}</span></p>)}
          </div>
          <TaxDemoStage />
          <p className="td__note">Example with made-up clients. Nothing is sent.</p>
          <div className="ti__next">
            <h2>Want this for your firm?</h2>
            <a href="#book" className="btn btn--main">Book a free setup call</a>
          </div>
          <ul className="ti__trust">
            {TAX_TRUST.map((item) => (
              <li key={item}><CheckIcon className="h-5 w-5" />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec ti__how">
        <div className="wrap">
          <Reveal className="sec__head">
            <h2>How it works</h2>
            <p>One link for every client. No app, no login.</p>
          </Reveal>
          <ol ref={stepsRef} className={`ti__steps${stepsInView ? ' is-in' : ''}`}>
            {TAX_STEPS.map(([title, text], index) => (
              <Reveal as="li" key={title} delay={index * 90}>
                <span className="ti__badge" aria-hidden="true">{index + 1}</span>
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={STEP_ICONS[index]} />
                </svg>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--deep">
        <Reveal className="wrap split">
          <div>
            <h2>Checked before it's saved. Kept in your accounts.</h2>
            <p className="ti__deeptext">
              Your setup runs in your own n8n, Google and OpenAI accounts. OpenAI reads each photo, your Drive stores it,
              and nothing goes through Muteeb Labs' servers. The live demo is different: it runs in our accounts and uses
              made-up sample forms only.
            </p>
            <p className="ti__deeptext">
              Uploads that fail a check aren't saved. AI can still misread a form, so review documents before you use them.
            </p>
          </div>
          <ul className="rows">
            {TAX_CHECKS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="sec">
        <Reveal className="wrap split">
          <div>
            <h2>We can build it around your firm</h2>
            <p className="ti__note">
              The demo is only the starting point. We set up the full version for you and fit it to the way you work.
            </p>
          </div>
          <ul className="ti__list">
            {TAX_DONE_FOR_YOU.map((item) => (
              <li key={item}><CheckIcon className="h-5 w-5" />{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <TaxIntakeBooking />
      <TaxIntakeSetup />

      <section className="sec sec--follow">
        <Reveal className="wrap split">
          <h2>FAQ</h2>
          <div className="ti__faq">
            {TAX_FAQ.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<ChevronDownIcon className="h-5 w-5" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <TaxIntakeBar after="ti-actions" />
    </div>
  )
}
