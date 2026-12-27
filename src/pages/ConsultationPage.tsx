import { FounderCard } from '../components/FounderCard'
import { GuidedForm } from '../components/GuidedForm'
import { EMAIL, REPLY_TIME } from '../data/portfolio'

const COPY = {
  book: {
    title: 'Book a free consultation',
    lead: 'Answer a few quick questions, then pick a time for a 30-minute video call with the engineer who would build it.',
  },
  contact: {
    title: 'Tell us about your project',
    lead: 'Answer a few quick questions, then send them to us or book a free call.',
  },
}

/** /book and /contact share one form. The visitor chooses a call or a message at the end. */
export function ConsultationPage({ kind }: { kind: 'book' | 'contact' }) {
  const { title, lead } = COPY[kind]
  return (
    <section className="page">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="formgrid">
          <GuidedForm source={`${kind}_page`} />
          <aside className="aside">
            <FounderCard />
            <div>
              <h3>What you'll leave with</h3>
              <p>A straight answer on whether custom software is worth it, and a clear next step.</p>
            </div>
            <div>
              <h3>Prefer email?</h3>
              <p>
                <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
              </p>
              <p>We reply {REPLY_TIME}. If you don't see our email, check your spam folder.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
