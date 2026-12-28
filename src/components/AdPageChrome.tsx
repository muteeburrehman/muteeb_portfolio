import { Link } from 'react-router-dom'
import { EMAIL, LEGAL_ADDRESS_LINES, LEGAL_ENTITY } from '../data/portfolio'
import { Wordmark } from './Wordmark'

/** Header and footer for ad landing pages: no menu, so visitors stay on the offer. */
export function AdPageHeader() {
  return (
    <header className="hd hd--ad">
      <div className="wrap hd__in" style={{ gap: 16 }}>
        <Link to="/"><Wordmark /></Link>
        <a href="#book" className="btn btn--line ml-auto whitespace-nowrap">Book a call</a>
      </div>
    </header>
  )
}

export function AdPageFooter() {
  return (
    <footer className="ft">
      <div className="wrap">
        <Wordmark />
        <address>{[LEGAL_ENTITY, ...LEGAL_ADDRESS_LINES].join(', ')}</address>
        <div className="ft__end">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {LEGAL_ENTITY}</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/data-deletion">Data Deletion</Link>
        </div>
      </div>
    </footer>
  )
}
