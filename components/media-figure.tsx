import Image, { type StaticImageData } from 'next/image'

type MediaFigureProps = {
  image: StaticImageData
  alt: string
  caption?: string
  sizes: string
}

export function MediaFigure({ image, alt, caption, sizes }: MediaFigureProps) {
  return (
    <figure className="media-figure">
      <div className="media-frame">
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          placeholder={image.blurDataURL ? 'blur' : 'empty'}
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
