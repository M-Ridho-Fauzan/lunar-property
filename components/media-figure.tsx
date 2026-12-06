import Image, { type StaticImageData } from 'next/image'

type MediaFigureProps = {
  image: StaticImageData
  alt: string
  caption?: string
  sample?: boolean
  sizes: string
}

export function MediaFigure({ image, alt, caption, sample = false, sizes }: MediaFigureProps) {
  return (
    <figure className={sample ? 'media-figure media-figure--sample' : 'media-figure'}>
      <div className="media-frame">
        <Image
          src={image}
          alt={alt}
          sizes={sample ? '64px' : sizes}
          placeholder={image.blurDataURL && !sample ? 'blur' : 'empty'}
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
