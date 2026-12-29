import { useEffect, useRef, useState } from 'react'
import { useLazyPoster } from '../hooks/useLazyPoster'

type VideoCardProps = { title: string; video: string; poster: string }

/** Silent preview on hover (or when scrolled into view on touch screens). A click plays it with sound. */
export function VideoCard({ title, video, poster }: VideoCardProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const cover = useLazyPoster(ref, `/work/${poster}`)
  const [playing, setPlaying] = useState(false)

  const preview = () => {
    const el = ref.current
    if (!el || playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.muted = true
    // Rejects when the pointer leaves before playback starts. Nothing to handle.
    el.play().catch(() => {})
  }

  const stopPreview = () => {
    if (!playing) ref.current?.load() // load() brings the cover back
  }

  const start = () => {
    const el = ref.current
    if (!el) return
    document.querySelectorAll('video').forEach((other) => other !== el && other.pause())
    setPlaying(true)
    el.muted = false
    el.currentTime = 0
    el.play().catch(() => {})
    el.focus()
  }

  const end = () => {
    setPlaying(false)
    ref.current?.load()
  }

  useEffect(() => {
    const el = ref.current
    if (!el || playing || !window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.muted = true
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.7 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [playing])

  return (
    <div
      className="video"
      onPointerEnter={(event) => event.pointerType === 'mouse' && preview()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && stopPreview()}
    >
      <video
        ref={ref}
        src={`/work/${video}`}
        poster={cover}
        aria-label={title}
        controls={playing}
        loop={!playing}
        muted={!playing}
        playsInline
        preload="none"
        onEnded={end}
      />
      {playing ? null : (
        <button type="button" className="video__play" onClick={start} aria-label={`Play with sound: ${title}`}>
          <span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
            <b>Play with sound</b>
          </span>
        </button>
      )}
    </div>
  )
}
