import { Link } from 'react-router-dom'
import { ContactForm } from '../components/ContactForm'
import { FounderCard } from '../components/FounderCard'
import { BOOK_CALL_PATH, CTA_LABEL, EMAIL, REPLY_TIME } from '../data/portfolio'

export function ContactPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Tell us about your project</h1>
        <p className="lead">Describe what you need or what's slowing you down. We reply {REPLY_TIME}.</p>
        <div className="formgrid">
          <ContactForm />
          <aside className="aside">
            <FounderCard />
            <div>
              <h3>Prefer to talk?</h3>
              <p>Pick a time for a 30-minute video call.</p>
              <Link to={BOOK_CALL_PATH} className="link">{CTA_LABEL}</Link>
            </div>
            <div>
              <h3>Email</h3>
              <p><a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a></p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
