type SceneProps = {
  /** File name in public/work, without the -720 / -1280 size suffix. */
  image: string
  alt: string
  priority?: boolean
  sizes?: string
}

export function Scene({
  image,
  alt,
  priority = false,
  sizes = '(max-width: 720px) 92vw, 580px',
}: SceneProps) {
  return (
    <div className="scene">
      <img
        src={`/work/${image}-1280.webp`}
        srcSet={`/work/${image}-720.webp 720w, /work/${image}-1280.webp 1280w`}
        sizes={sizes}
        alt={alt}
        width={1280}
        height={800}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </div>
  )
}
