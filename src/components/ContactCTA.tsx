import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH, CTA_LABEL, FOUNDER_LINKEDIN_URL } from '../data/portfolio'
import { FounderCard } from './FounderCard'

export function ContactCTA() {
  return (
    <section className="cta" id="about">
      <div className="wrap cta__in">
        <div className="cta__copy">
          <h2>Talk to the engineer, not a sales team</h2>
          <p>
            Bring your problem to a free 30-minute consultation with Muteeb and get a straight answer on whether custom software is worth it.
          </p>
          <div className="actions">
            <Link to={BOOK_CALL_PATH} className="btn btn--main">{CTA_LABEL}</Link>
            <a href={FOUNDER_LINKEDIN_URL} className="link" target="_blank" rel="noopener noreferrer">
              Muteeb on LinkedIn
            </a>
          </div>
        </div>
        <div className="cta__card">
          <FounderCard />
          <h3>On the call</h3>
          <ol>
            <li>Show us how the work gets done today.</li>
            <li>Ask anything about cost, time and how we work.</li>
            <li>Hear whether custom software is worth it for you.</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
