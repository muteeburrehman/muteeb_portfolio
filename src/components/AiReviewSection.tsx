import { Link } from 'react-router-dom'
import { AI_REVIEW_BOOK_PATH, AI_REVIEW_CTA, AI_REVIEW_PATH, AI_REVIEW_STEPS } from '../data/aiReview'
import { AiReviewExample } from './AiReviewExample'

export function AiReviewSection() {
  return (
    <section id="ai-review" className="sec">
      <div className="wrap reviewgrid">
        <div>
          <h2>Not sure where AI fits in your business?</h2>
          <p className="lead">Show us how you work today. We'll point out the jobs AI could take off your team, and the ones it shouldn't touch.</p>
          <ol className="reviewsteps">
            {AI_REVIEW_STEPS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="actions">
            <Link to={AI_REVIEW_BOOK_PATH} className="btn btn--main">{AI_REVIEW_CTA}</Link>
            <Link to={AI_REVIEW_PATH} className="link">How the review works</Link>
          </div>
        </div>
        <AiReviewExample />
      </div>
    </section>
  )
}
