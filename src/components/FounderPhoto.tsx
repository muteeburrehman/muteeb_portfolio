import { NAME } from '../data/portfolio'

export function FounderPhoto({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  return (
    <img
      className="founder"
      src="/work/muteeb-navy-880.webp"
      srcSet="/work/muteeb-navy-480.webp 480w, /work/muteeb-navy-680.webp 680w, /work/muteeb-navy-880.webp 880w"
      sizes={sizes}
      alt={`${NAME}, founder of Muteeb Labs`}
      width={880}
      height={1100}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
