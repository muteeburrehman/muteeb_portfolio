import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH, EMAIL } from '../data/portfolio'
import { FounderPhoto } from './FounderPhoto'

export function ContactCTA() {
  return (
    <section className="cta" id="about">
      <div className="wrap cta__in">
        <div className="cta__copy">
          <h2>Talk to the engineer, not a sales team</h2>
          <p>
            Muteeb Ur Rehman is the founder and lead engineer of Muteeb Labs. Bring your problem to
            a free 30-minute call and get a straight answer on whether custom software is worth it.
          </p>
          <div className="actions">
            <Link to={BOOK_CALL_PATH} className="btn btn--main">Book a free call</Link>
            <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
          </div>
        </div>
        <FounderPhoto sizes="(max-width: 720px) 320px, 420px" />
      </div>
    </section>
  )
}
