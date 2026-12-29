import { useEffect, useState, type RefObject } from 'react'

/** Browsers load every video cover straight away. This holds one back until the visitor scrolls near it. */
export function useLazyPoster(ref: RefObject<HTMLVideoElement | null>, poster: string) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '600px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return near ? poster : undefined
}
