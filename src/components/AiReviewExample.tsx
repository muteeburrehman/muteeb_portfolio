import { AI_REVIEW_EXAMPLE } from '../data/aiReview'

/** What the written list looks like, filled in for a made-up business. */
export function AiReviewExample() {
  return (
    <figure className="review">
      <figcaption>
        <span>Example AI review</span>
        <b>{AI_REVIEW_EXAMPLE.business}</b>
      </figcaption>
      <ul>
        {AI_REVIEW_EXAMPLE.rows.map(({ verdict, tone, job, advice }) => (
          <li key={job}>
            <span className={`review__tag review__tag--${tone}`}>{verdict}</span>
            <div>
              <b>{job}</b>
              <p>{advice}</p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}
