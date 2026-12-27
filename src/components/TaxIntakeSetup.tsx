import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { TAX_DOWNLOADS, TAX_GUIDE_URL, TAX_SETUP } from '../data/taxIntake'
import { useTaxFilesFree } from '../hooks/useTaxFilesFree'
import { ChevronDownIcon, DownloadIcon } from './icons'

/** Free files. The guide starts folded on phones, and opens for anyone sent straight to #setup. */
export function TaxIntakeSetup() {
  const guide = useRef<HTMLDetailsElement>(null)
  const { hash } = useLocation()
  const filesFree = useTaxFilesFree()

  useEffect(() => {
    if (guide.current && (hash === '#setup' || window.matchMedia('(min-width: 768px)').matches)) {
      guide.current.open = true
    }
  }, [hash])

  if (!filesFree) {
    return (
      <section id="setup" className="sec">
        <div className="wrap split">
          <h2>Want this for your firm?</h2>
          <div>
            <p className="ti__note">
              The free setup files ended on January 31. Book a free call and we'll show you how it would work for your firm.
            </p>
            <div className="actions"><a href="#book" className="btn btn--main">Book a call</a></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="setup" className="sec">
      <div className="wrap split">
        <div>
          <h2>Prefer to set it up yourself?</h2>
          <p className="ti__note">
            The basic version is <b>free until January 31</b>. Download it by then and it's yours to keep. It has no custom features or reminders, and it's easiest to install on a computer.
          </p>
          <p className="ti__note">What you need: an n8n account, a Google account and an OpenAI API key.</p>
        </div>
        <div>
          <ul className="ti__files">
            {TAX_DOWNLOADS.map(({ label, note, href }) => (
              <li key={href}>
                <span className="ti__type" aria-hidden="true">{href.split('.').pop()}</span>
                <div>
                  <h3>{label}</h3>
                  <p>{note}</p>
                </div>
                <a href={href} download className="btn btn--line" aria-label={`Download ${label}`}>
                  <DownloadIcon /> <span>Download</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="ti__faq ti__guide">
          <details ref={guide}>
            <summary>Setup guide<ChevronDownIcon className="h-5 w-5" /></summary>
            <ol>
              {TAX_SETUP.map(([title, text]) => (
                <li key={title}><b>{title}.</b> {text}</li>
              ))}
            </ol>
            {TAX_GUIDE_URL.startsWith('PASTE_') ? null : (
              <p><a href={TAX_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="link">Full setup guide →</a></p>
            )}
          </details>
          </div>
        </div>
      </div>
    </section>
  )
}
