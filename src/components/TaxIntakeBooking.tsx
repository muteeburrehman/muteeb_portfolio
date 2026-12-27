import { lazy, Suspense } from 'react'
import { TAX_CALL } from '../data/taxIntake'
import { useInView } from '../hooks/useInView'
import { useTaxFilesFree } from '../hooks/useTaxFilesFree'
import { FounderCard } from './FounderCard'
import { CheckIcon } from './icons'

// Loaded when the visitor gets near it, so the calendar never slows down the top of the page.
const BookingScheduler = lazy(() =>
  import('./BookingScheduler').then((m) => ({ default: m.BookingScheduler })),
)
const NEAR = { threshold: 0, rootMargin: '600px 0px' }

/** Booking without leaving the ad page. Bookings arrive labelled "Tax intake setup". */
export function TaxIntakeBooking() {
  const { ref, inView } = useInView<HTMLElement>(NEAR)
  const beforeRush = useTaxFilesFree()

  return (
    <section ref={ref} id="book" className="sec sec--soft">
      <div className="wrap ti__book">
        <div>
          <h2>Book a free setup call</h2>
          <p className="ti__note">
            30 minutes by video with Muteeb, the engineer who builds it.
          </p>
          {beforeRush ? (
            <p className="ti__note">Most W-2s arrive around the end of January. Book now to get ready before the rush.</p>
          ) : null}
        </div>
        <div className="ti__calendar">
          {inView ? (
            <Suspense fallback={null}>
              <BookingScheduler topic="Tax intake setup" source="tax_intake" />
            </Suspense>
          ) : null}
        </div>
        <div className="ti__call">
          <h3>What happens on the call</h3>
          <ul className="ti__list">
            {TAX_CALL.map((item) => (
              <li key={item}><CheckIcon className="h-5 w-5" />{item}</li>
            ))}
          </ul>
          <FounderCard />
        </div>
      </div>
    </section>
  )
}
