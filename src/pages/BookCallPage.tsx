import { Link } from 'react-router-dom'
import { BookingScheduler } from '../components/BookingScheduler'
import { FounderCard } from '../components/FounderCard'

export function BookCallPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Book a call</h1>
        <p className="lead">Pick a time to talk through your project. It's free.</p>
        <div className="formgrid">
          <BookingScheduler />
          <aside className="aside">
            <FounderCard />
            <div>
              <h3>What happens next</h3>
              <p>
                We'll email you a meeting link and a cancel link. If you don't see it, check your
                spam folder. On the call we'll scope the project and agree on next steps.
              </p>
            </div>
            <div>
              <h3>Rather write?</h3>
              <p><Link to="/contact" className="link">Send a message</Link></p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
