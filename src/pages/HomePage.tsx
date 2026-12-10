import { Link } from 'react-router-dom'
import { ContactCTA } from '../components/ContactCTA'
import { FounderPhoto } from '../components/FounderPhoto'
import { ServiceCard } from '../components/ServiceCard'
import { WorkItem } from '../components/WorkItem'
import { FAQ } from '../data/faq'
import { BOOK_CALL_PATH, CLIENTS, NAME, REPLY_TIME } from '../data/portfolio'
import { HOME_SERVICES } from '../data/services'

const STEPS = [
  ['Show us the problem', 'We look at how the work gets done today and agree on what finished means.'],
  ['Approve the plan', 'You see what we will build, what it connects to and what it should cost.'],
  ['Watch it take shape', 'Regular demos of working software, so you can change course early.'],
  ['Launch with support', 'We stay on to fix, monitor and improve it once your team is using it.'],
] as const

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__in">
          <div className="hero__copy">
            <h1>Custom software for businesses that have outgrown spreadsheets</h1>
            <p className="lead">
              We design, build and support web platforms, inventory systems and automation that fit
              the way your business already works.
            </p>
            <div className="actions">
              <Link to={BOOK_CALL_PATH} className="btn btn--main">Book a free 30-minute call</Link>
              <a href="#work" className="link">See our work</a>
            </div>
            <p className="hero__note">Rather write? <Link to="/contact" className="link">Send a message</Link>. We reply {REPLY_TIME}.</p>
          </div>
          <div className="hero__photo">
            <FounderPhoto priority sizes="(max-width: 820px) 92vw, 540px" />
            <p className="hero__name"><b>{NAME}</b><span>Founder and lead engineer</span></p>
          </div>
        </div>
      </section>

      <section className="clients" aria-label="Clients">
        <div className="wrap">
          <p>We've built for</p>
          <ul>{CLIENTS.map((client) => <li key={client}>{client}</li>)}</ul>
        </div>
      </section>

      <section id="work" className="sec">
        <div className="wrap">
          <div className="sec__head">
            <h2>Work we've shipped</h2>
          </div>
          <div className="pair">
            <WorkItem id="pitprize" />
            <WorkItem id="marblesemen" />
          </div>
        </div>
      </section>

      <section id="services" className="sec sec--deep">
        <div className="wrap">
          <div className="sec__head">
            <h2>More we can build for you</h2>
          </div>
          <div className="pair">
            {HOME_SERVICES.map((service) => <ServiceCard key={service.path} service={service} />)}
          </div>
          <p className="fine">Screens here are examples.</p>
        </div>
      </section>

      <section id="process" className="sec">
        <div className="wrap split">
          <h2>How we work together</h2>
          <ol className="rows">
            {STEPS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="sec sec--faq">
        <div className="wrap split">
          <h2>Questions people ask first</h2>
          <div className="faq">
            {FAQ.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
