import { useEffect, useRef, useState } from 'react'

/** Phone-shaped ad video. Plays silently while on screen; the button restarts it with sound. */
export function TaxIntakeVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || sound || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.muted = true
          // Rejects when the browser blocks autoplay. The poster and button stay, so nothing to handle.
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [sound])

  const start = () => {
    const el = ref.current
    if (!el) return
    setSound(true)
    el.muted = false
    el.currentTime = 0
    el.play().catch(() => {})
    el.focus()
  }

  const end = () => {
    setSound(false)
    ref.current?.load() // brings the poster back
  }

  return (
    <div className="ti__video">
      <video
        ref={ref}
        src="/work/tax-intake-ad.mp4"
        poster="/images/tax-intake/ad-poster.webp"
        width={720}
        height={1280}
        aria-label="30-second video: how the AI tax document intake works"
        controls={sound}
        loop={!sound}
        muted={!sound}
        playsInline
        preload="metadata"
        onEnded={end}
      />
      {sound ? null : (
        <button type="button" className="ti__sound" onClick={start}>
          <span className="ti__chip">🔊 Tap for sound</span>
          {/* Shown instead of the chip when motion is reduced, because the video is not playing. */}
          <span className="ti__playicon">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
            <span className="sr-only">Play video</span>
          </span>
        </button>
      )}
    </div>
  )
}
