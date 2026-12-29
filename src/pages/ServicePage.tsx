import { Link } from 'react-router-dom'
import { AiReviewExample } from '../components/AiReviewExample'
import { ContactCTA } from '../components/ContactCTA'
import { Faq } from '../components/Faq'
import { Scene } from '../components/Scene'
import { ServiceCard } from '../components/ServiceCard'
import { VideoPricing } from '../components/VideoPricing'
import { AI_REVIEW_BOOK_PATH, AI_REVIEW_CTA, AI_REVIEW_PRICING } from '../data/aiReview'
import { BOOK_CALL_PATH, CTA_LABEL, WORK } from '../data/portfolio'
import { SERVICES, SOFTWARE_PRICING, type Service } from '../data/services'

export function ServicePage({ service }: { service: Service }) {
  const index = SERVICES.indexOf(service)
  const pricing = service.aiReview ? AI_REVIEW_PRICING : SOFTWARE_PRICING
  const work = service.work && WORK[service.work]
  const others = [1, 2, 3].map((step) => SERVICES[(index + step) % SERVICES.length])

  return (
    <>
      <section className="page">
        <div className="wrap svc">
          <div>
            <h1>{service.headline}</h1>
            <p className="lead">{service.intro}</p>
            <div className="actions">
              <Link to={service.aiReview ? AI_REVIEW_BOOK_PATH : BOOK_CALL_PATH} className="btn btn--main">
                {service.aiReview ? AI_REVIEW_CTA : CTA_LABEL}
              </Link>
              {service.videoPricing ? (
                <a href="#pricing" className="link">See styles and prices</a>
              ) : (
                <Link to="/contact" className="link">Send project details</Link>
              )}
            </div>
          </div>
          {service.aiReview ? <AiReviewExample /> : (
            <div>
              <Scene image={service.image} alt={service.imageAlt} priority />
              {service.example ? <p className="fine">Example screens</p> : null}
            </div>
          )}
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap split">
          <div>
            <h2>What's included</h2>
            {service.audience ? <p className="note">For {service.audience}.</p> : null}
          </div>
          <ul className="rows">
            {service.features.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.steps ? (
        <section className="sec">
          <div className="wrap split">
            <h2>How it works</h2>
            <ol className="rows">
              {service.steps.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {work ? (
        <section className="sec">
          <div className="wrap split">
            <h2>One we built</h2>
            <div>
              <h3>{work.name}</h3>
              <p className="note">{work.summary}</p>
              <div className="actions">
                <Link to={work.caseStudy} className="link">Read the case study</Link>
                <a href={work.url} target="_blank" rel="noopener noreferrer" className="link">
                  Visit {work.url.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {service.videoPricing ? <VideoPricing /> : (
        <section id="pricing" className="sec sec--soft">
          <div className="wrap split">
            <div>
              <h2>How pricing works</h2>
              {service.aiReview ? null : (
                <p className="note">We price by project, because no two businesses need the same thing.</p>
              )}
            </div>
            <ul className="rows">
              {pricing.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {service.faq ? <Faq title="Common questions" items={service.faq} /> : null}

      <section className="sec sec--deep">
        <div className="wrap">
          <div className="sec__head"><h2>Other ways we can help</h2></div>
          <div className="trio">
            {others.map((item) => (
              <ServiceCard key={item.path} service={item} sizes="(max-width: 720px) 92vw, 380px" />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA aiReview={service.aiReview} />
    </>
  )
}
