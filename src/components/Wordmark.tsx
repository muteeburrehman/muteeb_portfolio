import { SITE_BRAND } from '../data/portfolio'

/** The Muteeb Labs logo. Source files live in /brand. */
export function Wordmark() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" />
        <path d="M7 23V9h3.6l5.4 8 5.4-8H25v14h-3.6v-8.3L16 22.5l-5.4-7.8V23z" />
      </svg>
      {SITE_BRAND}
    </span>
  )
}
