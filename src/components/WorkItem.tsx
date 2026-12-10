import { Link } from 'react-router-dom'
import { WORK, type WorkId } from '../data/portfolio'
import { Scene } from './Scene'

export function WorkItem({ id }: { id: WorkId }) {
  const work = WORK[id]
  return (
    <article>
      <Scene image={work.image} alt={work.imageAlt} />
      <div className="work__text">
        <h3>{work.name}</h3>
        <p>{work.summary}</p>
        <dl className="facts">
          {work.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="actions">
          {work.caseStudy ? <Link to={work.caseStudy} className="link">Read the case study</Link> : null}
          {work.url ? (
            <a href={work.url} target="_blank" rel="noopener noreferrer" className="link">
              Visit {work.url.replace('https://', '')}
            </a>
          ) : null}
          <Link to={work.service} className="link">Build something like this</Link>
        </div>
      </div>
    </article>
  )
}
