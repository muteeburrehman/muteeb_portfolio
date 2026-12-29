import { FounderCard } from '../components/FounderCard'
import { GuidedForm } from '../components/GuidedForm'
import { AI_REVIEW_NEED } from '../data/aiReview'
import { EMAIL, REPLY_NOTE } from '../data/portfolio'
import { useIsAiReview } from '../hooks/useIsAiReview'

const SOFTWARE_OUTCOME = 'A straight answer on whether custom software is worth it, and a clear next step.'

const COPY = {
  book: {
    title: 'Book a free consultation',
    lead: 'Answer a few quick questions, then pick a time for a 30-minute video call with the engineer who would build it.',
    outcome: SOFTWARE_OUTCOME,
  },
  contact: {
    title: 'Tell us about your project',
    lead: 'Answer a few quick questions, then send them to us or book a free call.',
    outcome: SOFTWARE_OUTCOME,
  },
  aiReview: {
    title: 'Book a free AI review',
    lead: 'Answer a few quick questions, then pick a time for a 30-minute video call about how your business runs today.',
    outcome: "After the call, a short written list of up to three places where AI could help, and where it isn't worth it.",
  },
}

/** /book and /contact share one form. The visitor chooses a call or a message at the end. */
export function ConsultationPage({ kind }: { kind: 'book' | 'contact' }) {
  const isAiReview = useIsAiReview() && kind === 'book'
  const { title, lead, outcome } = COPY[isAiReview ? 'aiReview' : kind]
  return (
    <section className="page">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="formgrid">
          <GuidedForm
            key={isAiReview ? 'ai-review' : kind}
            source={isAiReview ? 'ai_review' : `${kind}_page`}
            need={isAiReview ? AI_REVIEW_NEED : ''}
          />
          <div className="aside">
            <FounderCard />
            <div>
              <h3>What you'll leave with</h3>
              <p>{outcome}</p>
            </div>
            <div>
              <h3>Prefer email?</h3>
              <p>
                <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
              </p>
              <p>{REPLY_NOTE} If you don't see our email, check your spam folder.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
