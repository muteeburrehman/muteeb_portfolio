import { useEffect, useState } from 'react'
import { TAX_DEMO_URL } from '../data/taxIntake'

/** Phone-only bar. Shows once the buttons in `after` have scrolled away, and hides while booking is on screen. */
export function TaxIntakeBar({ after }: { after: string }) {
  const [past, setPast] = useState(false)
  const [booking, setBooking] = useState(false)

  useEffect(() => {
    const buttons = document.getElementById(after)
    const book = document.getElementById('book')
    if (!buttons || !book) return
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (target === book) setBooking(isIntersecting)
        else setPast(!isIntersecting && boundingClientRect.top < 0)
      }
    })
    observer.observe(buttons)
    observer.observe(book)
    return () => observer.disconnect()
  }, [after])

  return (
    <div className={past && !booking ? 'ti__bar is-on' : 'ti__bar'}>
      <a href={TAX_DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn btn--line">Try demo</a>
      <a href="#book" className="btn btn--main">Book a call</a>
    </div>
  )
}
