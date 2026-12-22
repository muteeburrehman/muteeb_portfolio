import { Link } from 'react-router-dom'
import { BookingScheduler } from '../components/BookingScheduler'
import { FounderCard } from '../components/FounderCard'

export function BookCallPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Book a free consultation</h1>
        <p className="lead">30 minutes by video with the engineer who would build your software. Pick a time that suits you.</p>
        <div className="formgrid">
          <BookingScheduler />
          <aside className="aside">
            <FounderCard />
            <div>
              <h3>What you'll leave with</h3>
              <p>A straight answer on whether custom software is worth it, and a clear next step.</p>
            </div>
            <div>
              <h3>After you book</h3>
              <p>
                We'll email you a meeting link and a cancel link. If you don't see it, check your
                spam folder.
              </p>
            </div>
            <div>
              <h3>Rather write?</h3>
              <p><Link to="/contact" className="link">Send project details</Link></p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
