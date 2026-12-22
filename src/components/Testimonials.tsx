import { TESTIMONIALS } from '../data/portfolio'

/** Shows nothing until TESTIMONIALS has a real, approved client quote. */
export function Testimonials() {
  if (!TESTIMONIALS.length) return null

  return (
    <section className="sec sec--soft">
      <div className="wrap">
        <div className="sec__head"><h2>What clients say</h2></div>
        <div className="trio">
          {TESTIMONIALS.map(({ quote, name, role }) => (
            <figure key={name} className="pack">
              <blockquote>{quote}</blockquote>
              <figcaption><strong>{name}</strong><span className="block">{role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
