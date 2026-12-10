import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH } from '../data/portfolio'
import { SERVICES } from '../data/services'
import { ChevronDownIcon } from './icons'
import { SmartLink } from './SmartLink'
import { Wordmark } from './Wordmark'

export function Navbar() {
  const [navOpen, setNavOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const close = () => {
    setNavOpen(false)
    setMenuOpen(false)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="hd">
      <div className="wrap hd__in">
        <Link to="/" onClick={close}>
          <Wordmark />
        </Link>
        <button
          type="button"
          className="hd__toggle"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={() => setNavOpen(!navOpen)}
        >
          {navOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={navOpen ? 'is-open' : undefined}>
          <ul className="hd__links">
            <li>
              <SmartLink to="/#work" onClick={close}>Work</SmartLink>
            </li>
            <li
              className={`hd__menu${menuOpen ? ' hd__menu--open' : ''}`}
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
              }}
            >
              <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
                Services
                <ChevronDownIcon className="h-4 w-4" />
              </button>
              <div className="hd__panel">
                {SERVICES.map((service) => (
                  <Link key={service.path} to={service.path} onClick={close}>{service.name}</Link>
                ))}
              </div>
            </li>
            <li>
              <SmartLink to="/#about" onClick={close}>About</SmartLink>
            </li>
            <li>
              <Link to="/contact" onClick={close}>Contact</Link>
            </li>
            <li>
              <Link to={BOOK_CALL_PATH} className="btn btn--main" onClick={close}>Book a call</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
