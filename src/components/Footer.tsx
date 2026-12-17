import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH, EMAIL, LEGAL_ADDRESS_LINES, LEGAL_ENTITY, LINKEDIN_URL } from '../data/portfolio'
import { SERVICES } from '../data/services'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__in">
          <div>
            <Wordmark />
            <address>
              {LEGAL_ENTITY}
              {LEGAL_ADDRESS_LINES.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.path}>
                  <Link to={service.path}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Link to={BOOK_CALL_PATH}>Book a call</Link></li>
              <li><Link to="/contact">Send a message</Link></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/data-deletion">Data Deletion</Link></li>
            </ul>
          </div>
        </div>
        <p className="ft__end" suppressHydrationWarning>© {new Date().getFullYear()} {LEGAL_ENTITY}</p>
      </div>
    </footer>
  )
}
