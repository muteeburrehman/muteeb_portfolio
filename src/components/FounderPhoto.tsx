import { NAME } from '../data/portfolio'

export function FounderPhoto({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  return (
    <img
      src="/work/muteeb-880.webp"
      srcSet="/work/muteeb-480.webp 480w, /work/muteeb-880.webp 880w"
      sizes={sizes}
      alt={`${NAME}, founder of Muteeb Labs`}
      width={880}
      height={880}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
