import { useSyncExternalStore, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

const noUpdates = () => () => {}

/** Opens the real AI form on the demo page and keeps the ad's campaign labels, so a booking made there still shows which ad it came from. */
export function TaxDemoLink({ className, children }: { className: string; children: ReactNode }) {
  const search = useSyncExternalStore(noUpdates, () => window.location.search, () => '')
  return <Link to={{ pathname: '/tax-demo', search, hash: '#try' }} className={className}>{children}</Link>
}
