import Image, { type StaticImageData } from 'next/image'
import { IconArrowsDiagonal } from '@tabler/icons-react'

type MediaFigureProps = {
  image: StaticImageData
  alt: string
  caption?: string
  sizes: string
  linkToFullImage?: boolean
  aboveTheFold?: boolean
}

export function MediaFigure({ image, alt, caption, sizes, linkToFullImage, aboveTheFold }: MediaFigureProps) {
  const preview = (
    <Image
      src={image}
      alt={alt}
      sizes={sizes}
      loading={aboveTheFold ? 'eager' : undefined}
      fetchPriority={aboveTheFold ? 'high' : undefined}
      placeholder={image.blurDataURL ? 'blur' : 'empty'}
    />
  )

  return (
    <figure className="media-figure">
      {linkToFullImage ? (
        <a className="media-frame media-frame-link" href={image.src}>
          <span className="sr-only">View full image: </span>
          {preview}
          <IconArrowsDiagonal className="media-frame-link-icon" size={16} aria-hidden="true" />
        </a>
      ) : (
        <div className="media-frame">{preview}</div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
