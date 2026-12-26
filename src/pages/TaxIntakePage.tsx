import { FounderCard } from '../components/FounderCard'
import { TaxIntakeBooking } from '../components/TaxIntakeBooking'
import { TaxIntakeShowcase } from '../components/TaxIntakeShowcase'
import { TaxIntakeVideo } from '../components/TaxIntakeVideo'
import { ArrowIcon, CheckIcon, ChevronDownIcon, DownloadIcon } from '../components/icons'
import { Reveal } from '../components/ui/Reveal'
import {
  TAX_CHECKS,
  TAX_DEMO_URL,
  TAX_DONE_FOR_YOU,
  TAX_DOWNLOADS,
  TAX_FAQ,
  TAX_GUIDE_URL,
  TAX_OPTIONS,
  TAX_OWNED,
  TAX_SETUP,
  TAX_STEPS,
  TAX_TRUST,
} from '../data/taxIntake'
import { useInView } from '../hooks/useInView'
import '../styles/tax-intake.css'
import '../styles/tax-showcase.css'

/** Camera, scan, folder, table. Same order as TAX_STEPS. */
const STEP_ICONS = [
  'M4 8h3l1.5-2.5h7L17 8h3v11H4zM12 16.5a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z',
  'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 10h8M8 14h5',
  'M3.5 18.5v-13h6l2 2.5h9v10.5z',
  'M4 5h16v14H4zM4 10h16M10 10v9M13 14.6l1.4 1.4 2.8-2.8',
]

export function TaxIntakePage() {
  const { ref: stepsRef, inView: stepsInView } = useInView<HTMLOListElement>()

  return (
    <div className="ti">
      <section className="page ti__hero">
        <div className="wrap ti__heroin">
          <div className="ti__copy">
            <p className="ti__eyebrow">Free tool for tax pros</p>
            <h1>Stop chasing clients for W-2s.</h1>
            <p className="lead">
              Your clients snap a photo of their W-2 or 1099. AI reads it, files it in their folder, updates your
              tracker and shows the client exactly what's still missing.
            </p>
            <ul className="ti__trust">
              {TAX_TRUST.map((item) => (
                <li key={item}><CheckIcon className="h-4 w-4" />{item}</li>
              ))}
            </ul>
            <div className="ti__cta">
              <div className="actions">
                <a href={TAX_DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn btn--main">
                  Try the live demo <ArrowIcon />
                </a>
                <a href="#setup" className="btn btn--line">Get the free setup files</a>
              </div>
              <p className="ti__demo">
                <b>This is a demo of what AI can do.</b> Use the sample forms, not real documents. Want your own version?{' '}
                <a href="#book" className="link">We can build it for your firm</a>
              </p>
              <p className="fine">No account needed. The demo asks for your email, then sends a receipt and up to two follow-ups.</p>
            </div>
          </div>
          <TaxIntakeVideo />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec__head">
            <h2>Try the demo, then make it yours</h2>
            <p>The demo is only the starting point. We can build the full version around how your firm works.</p>
          </Reveal>
          <ul className="trio ti__options">
            {TAX_OPTIONS.map(({ tag, title, points, cta, href }, index) => {
              const custom = tag === 'Custom'
              return (
                <Reveal as="li" key={tag} delay={index * 90} className={custom ? 'ti__option is-custom' : 'ti__option'}>
                  <span className="ti__tag">{tag}</span>
                  <h3>{title}</h3>
                  <ul>
                    {points.map((point) => (
                      <li key={point}><CheckIcon className="h-5 w-5" />{point}</li>
                    ))}
                  </ul>
                  <a
                    href={href}
                    className={custom ? 'btn btn--white' : 'btn btn--line'}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {cta}
                  </a>
                </Reveal>
              )
            })}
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

      <section className="sec sec--soft">
        <div className="wrap">
          <Reveal className="sec__head"><h2>What you and your client see</h2></Reveal>
          <Reveal><TaxIntakeShowcase /></Reveal>
        </div>
      </section>

      <section className="sec">
        <Reveal className="wrap split">
          <div>
            <h2>Checked before it's saved</h2>
            <p className="ti__note">Uploads that fail a check aren't saved. AI can still misread a form, so review
              documents before you use them.</p>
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

      <section className="sec sec--deep">
        <Reveal className="wrap">
          <h2>Your data stays yours</h2>
          <p className="ti__deeptext">
            Your setup runs in your own n8n, Google and OpenAI accounts. OpenAI reads each photo, your Drive stores it,
            and nothing goes through Muteeb Labs' servers. The live demo is different: it runs in our accounts, so
            use the sample forms only.
          </p>
          <ul className="ti__owned">
            {TAX_OWNED.map((item) => (
              <li key={item}><CheckIcon className="h-5 w-5" />{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="setup" className="sec">
        <div className="wrap">
          <Reveal className="sec__head">
            <h2>Set it up yourself, free</h2>
            <p>
              This is the starter version: the files and steps to run the basic workflow in your own accounts. Need it to
              fit how your firm works? We can build that for you.
            </p>
          </Reveal>
          <ul className="trio">
            {TAX_DOWNLOADS.map(({ label, note, href }, index) => (
              <Reveal as="li" key={href} delay={index * 90} className="ti__file">
                <span className="ti__type" aria-hidden="true">{href.split('.').pop()}</span>
                <h3>{label}</h3>
                <p>{note}</p>
                <a href={href} download className="btn btn--line" aria-label={`Download ${label}`}>
                  <DownloadIcon /> Download
                </a>
              </Reveal>
            ))}
          </ul>
          <div className="ti__after">
            {TAX_GUIDE_URL.startsWith('PASTE_') ? null : (
              <p><a href={TAX_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="link">Full setup guide →</a></p>
            )}
            <p>What you need: an n8n account, a Google account and an OpenAI API key.</p>
          </div>
          <div className="ti__guide">
            <h3>Setup guide</h3>
            <ol>
              {TAX_SETUP.map(([title, text]) => (
                <li key={title}><b>{title}.</b> {text}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec sec--soft">
        <Reveal className="wrap ti__done">
          <div>
            <h2>Want it built around your firm?</h2>
            <p className="ti__note">
              The demo shows what AI can do with tax documents. We can set it up for you and customize it to the way your
              firm works.
            </p>
            <ul className="ti__list">
              {TAX_DONE_FOR_YOU.map((item) => (
                <li key={item}><CheckIcon className="h-5 w-5" />{item}</li>
              ))}
            </ul>
            <div className="actions">
              <a href="#book" className="btn btn--main">Book a free setup call</a>
              <a href={TAX_DEMO_URL} target="_blank" rel="noopener noreferrer" className="link">Or try the demo first</a>
            </div>
          </div>
          <FounderCard />
        </Reveal>
      </section>

      <section className="sec">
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

      <TaxIntakeBooking />
    </div>
  )
}
