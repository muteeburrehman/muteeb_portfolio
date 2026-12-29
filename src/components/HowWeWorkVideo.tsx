import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BOOK_CALL_PATH, CTA_LABEL } from '../data/portfolio'
import { useLazyPoster } from '../hooks/useLazyPoster'
import { Reveal } from './ui/Reveal'

/** Silent looping preview while in view. The button restarts it with sound; once it ends, the poster stays. */
export function HowWeWorkVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const cover = useLazyPoster(ref, '/work/how-we-work-cover.webp')
  const [mode, setMode] = useState<'preview' | 'sound' | 'done'>('preview')
  const [moving, setMoving] = useState(false)
  const [stopped, setStopped] = useState(false)
  const withSound = mode === 'sound'

  const start = () => {
    const el = ref.current
    if (!el) return
    document.querySelectorAll('video').forEach((other) => other !== el && other.pause())
    setMode('sound')
    el.muted = false
    el.loop = false
    el.currentTime = 0
    el.play().catch(() => {})
    el.controls = true // the video can only take focus once it has controls
    el.focus()
  }

  const end = () => {
    setMode('done')
    ref.current?.load() // load() brings the poster back
  }

  const toggle = () => {
    if (!stopped) ref.current?.pause()
    setStopped(!stopped)
  }

  useEffect(() => {
    const el = ref.current
    if (!el || mode !== 'preview' || stopped) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          el.muted = true
          // Rejects when it scrolls away before playback starts. Nothing to handle.
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mode, stopped])

  return (
    <Reveal className="motion-reduce:transition-none">
      <section id="how-we-work" className="sec sec--tight">
        <div className="wrap how">
          <div>
            <h2>See how we work in under a minute</h2>
            <p className="note">What we build, how a project runs from first call to launch, and who you'll be talking to.</p>
            <div className="actions">
              <Link to={BOOK_CALL_PATH} className="btn btn--main">{CTA_LABEL}</Link>
            </div>
          </div>
          <div className="how__frame">
            <video
              ref={ref}
              src="/work/how-we-work.mp4"
              poster={cover}
              width={1920}
              height={1080}
              aria-label="Muteeb Labs: how we work (video, 57 seconds, captions included)"
              controls={withSound}
              loop={!withSound}
              muted={!withSound}
              playsInline
              preload="none"
              onPlay={() => setMoving(true)}
              onPause={() => setMoving(false)}
              onEnded={end}
            />
            {withSound ? null : (
              <button type="button" className="how__play" onClick={start}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15l12.5-7.5z" />
                </svg>
                Play with sound
              </button>
            )}
            {mode === 'preview' && (moving || stopped) ? (
              <button type="button" className="how__pause" onClick={toggle} aria-label={stopped ? 'Play silent preview' : 'Pause silent preview'}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d={stopped ? 'M7 4.5v15l12.5-7.5z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      </section>
    </Reveal>
  )
}
