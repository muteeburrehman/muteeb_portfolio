import { Link } from 'react-router-dom'
import { AiReviewSection } from '../components/AiReviewSection'
import { ContactCTA } from '../components/ContactCTA'
import { FounderPhoto } from '../components/FounderPhoto'
import { HowWeWorkVideo } from '../components/HowWeWorkVideo'
import { ServiceCard } from '../components/ServiceCard'
import { Testimonials } from '../components/Testimonials'
import { VideoWork } from '../components/VideoWork'
import { WorkItem } from '../components/WorkItem'
import { FAQ } from '../data/faq'
import { BOOK_CALL_PATH, CLIENTS, CTA_LABEL, NAME, REPLY_NOTE } from '../data/portfolio'
import { HOME_SERVICES } from '../data/services'

const STEPS = [
  ['Free consultation', 'Show us how the work gets done today. You get a straight answer on whether custom software is worth it.'],
  ['Approve the plan', 'You see what we will build, what finished means and the full price.'],
  ['Watch it take shape', 'Regular demos of working software, so you can change course early.'],
  ['Launch with support', 'We stay on to fix, monitor and improve it once your team is using it.'],
] as const

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__in">
          <div className="hero__copy">
            <h1>Software and AI, built around how your business works</h1>
            <p className="lead">
              We find the work that slows your team down, then build the software or automation to
              fix it. Not sure where AI fits? We'll help you find out.
            </p>
            <div className="actions">
              <Link to={BOOK_CALL_PATH} className="btn btn--main">{CTA_LABEL}</Link>
              <a href="#work" className="link">See our work</a>
            </div>
            <p className="hero__note">30 minutes by video. Rather write? <Link to="/contact" className="link">Send project details</Link>. {REPLY_NOTE}</p>
          </div>
          <div className="hero__photo">
            <FounderPhoto priority sizes="(max-width: 480px) 92vw, 440px" />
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

      <HowWeWorkVideo />

      <AiReviewSection />

      <section id="work" className="sec">
        <div className="wrap">
          <div className="sec__head">
            <h2>Work we've shipped</h2>
          </div>
          <div className="pair">
            <WorkItem id="pitprize" />
            <WorkItem id="marblesemen" />
          </div>
          <VideoWork />
        </div>
      </section>

      <Testimonials />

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
          <div>
            <h2>From first talk to launch</h2>
            <div className="actions">
              <Link to={BOOK_CALL_PATH} className="btn btn--main">{CTA_LABEL}</Link>
            </div>
          </div>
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
