import { Link } from 'react-router-dom'
import { ContactCTA } from '../components/ContactCTA'
import { Scene } from '../components/Scene'
import { CASE_STUDIES, WORK, type WorkId } from '../data/portfolio'

export function CaseStudyPage({ id }: { id: WorkId }) {
  const study = CASE_STUDIES[id]
  const sections = [
    ['The problem', study.challenge],
    ['Our approach', study.approach],
    ['What we built', study.delivered],
    ['The result', study.results],
  ] as const

  return (
    <article>
      <header className="page">
        <div className="wrap">
          <h1>{study.headline}</h1>
          <p className="lead">{study.overview}</p>
          <div className="actions">
            <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--main">
              Visit {study.liveUrl.replace('https://', '')}
            </a>
            <Link to={WORK[id].service} className="link">Build something like this</Link>
          </div>
        </div>
      </header>
      <div className="wrap">
        <Scene
          image={WORK[id].image}
          alt={WORK[id].imageAlt}
          priority
          sizes="(max-width: 1240px) 92vw, 1160px"
        />
      </div>
      <div className="sec">
        <div className="wrap stack-lg">
          {sections.map(([title, items]) => (
            <section key={title} className="split">
              <h2>{title}</h2>
              <ul className="bullets">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
          <section className="split">
            <h2>Built with</h2>
            <p>{study.stack.join(', ')}</p>
          </section>
        </div>
      </div>
      <ContactCTA />
    </article>
  )
}
