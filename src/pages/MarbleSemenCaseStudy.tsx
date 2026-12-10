import { ContactCTA } from '../components/ContactCTA'
import { Scene } from '../components/Scene'
import { MARBLESEMEN_CASE_STUDY as cs, WORK } from '../data/portfolio'

const SECTIONS = [
  ['The problem', cs.challenge],
  ['Our approach', cs.approach],
  ['What we built', cs.delivered],
  ['The result', cs.results],
] as const

export function MarbleSemenCaseStudy() {
  return (
    <article>
      <header className="page">
        <div className="wrap">
          <h1>An online store for a Wagyu genetics business</h1>
          <p className="lead">{cs.overview}</p>
          <div className="actions">
            <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--main">
              Visit marblesemen.com
            </a>
          </div>
        </div>
      </header>
      <div className="wrap">
        <Scene
          image={WORK.marblesemen.image}
          alt={WORK.marblesemen.imageAlt}
          priority
          sizes="(max-width: 1240px) 92vw, 1160px"
        />
      </div>
      <div className="sec">
        <div className="wrap stack-lg">
          {SECTIONS.map(([title, items]) => (
            <section key={title} className="split">
              <h2>{title}</h2>
              <ul className="bullets">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
          <section className="split">
            <h2>Built with</h2>
            <p>{cs.stack.join(', ')}</p>
          </section>
        </div>
      </div>
      <ContactCTA />
    </article>
  )
}
