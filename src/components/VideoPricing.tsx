import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH, CTA_LABEL } from '../data/portfolio'
import { VIDEO_NOTES, VIDEO_PACKAGES, VIDEO_STYLES, VIDEO_TERMS } from '../data/videoPricing'
import { VideoCard } from './VideoCard'

export function VideoPricing() {
  return (
    <>
      <section id="pricing" className="sec sec--soft">
        <div className="wrap">
          <div className="sec__head">
            <h2>Pick a style, see the price</h2>
            <p>Prices are for one video of up to 30 seconds. You approve a fixed quote before we start.</p>
          </div>
          <ul className="trio">
            {VIDEO_STYLES.map(({ name, price, text, why, ...clip }) => (
              <li key={name} className="style">
                <VideoCard {...clip} />
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p>{text}</p>
                <p className="style__why">{why}</p>
              </li>
            ))}
          </ul>
          <p className="fine">These videos are concept demos: our own ideas, not client projects.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec__head"><h2>What the price covers</h2></div>
          <div className="trio">
            {VIDEO_TERMS.map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="bullets terms">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <div className="sec__head"><h2>Packages</h2></div>
          <ul className="trio">
            {VIDEO_PACKAGES.map(([name, price, amount, text]) => (
              <li key={name} className="pack">
                <h3>{name}</h3>
                <p className="price">{price}</p>
                <p><strong>{amount}</strong></p>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="notes">
            {VIDEO_NOTES.map((note) => <p key={note}>{note}</p>)}
          </div>
          <div className="actions">
            <Link to={BOOK_CALL_PATH} className="btn btn--main">{CTA_LABEL}</Link>
            <Link to="/contact" className="link">Send project details</Link>
          </div>
        </div>
      </section>
    </>
  )
}
