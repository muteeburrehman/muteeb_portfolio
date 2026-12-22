import { Link } from 'react-router-dom'
import {
  BOOK_CALL_PATH,
  COMPANY_SOCIALS,
  CTA_LABEL,
  EMAIL,
  FOUNDER_SOCIALS,
  LEGAL_ADDRESS_LINES,
  LEGAL_ENTITY,
} from '../data/portfolio'
import { SERVICES } from '../data/services'
import { Wordmark } from './Wordmark'

function SocialList({ title, links }: { title: string; links: typeof COMPANY_SOCIALS | typeof FOUNDER_SOCIALS }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {links.map(([name, url]) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
          </li>
        ))}
      </ul>
    </>
  )
}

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
            <h2>Start a project</h2>
            <ul>
              <li><Link to={BOOK_CALL_PATH}>{CTA_LABEL}</Link></li>
              <li><Link to="/contact">Send project details</Link></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
          </div>
          <div className="ft__social">
            <SocialList title="Follow Muteeb Labs" links={COMPANY_SOCIALS} />
            <SocialList title="Ship It with Muteeb" links={FOUNDER_SOCIALS} />
          </div>
        </div>
        <div className="ft__end">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {LEGAL_ENTITY}</p>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/data-deletion">Data Deletion</Link>
        </div>
      </div>
    </footer>
  )
}
