'use client'

import { IconX } from '@tabler/icons-react'
import Image from 'next/image'
import { useRef, useState, type MouseEvent, type ReactNode } from 'react'

type FullImage = { src: string; alt: string; width: number; height: number }

export function GalleryImageDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLAnchorElement>(null)
  const [photo, setPhoto] = useState<FullImage | null>(null)

  function openPhoto(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    const modal = dialog.current
    const link = event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('a.media-frame-link')
      : null
    const src = link?.getAttribute('href')
    const thumbnail = link?.querySelector('img')
    if (!modal || typeof modal.showModal !== 'function' || !link || !src || !thumbnail) return

    event.preventDefault()
    trigger.current = link
    setPhoto({
      src,
      alt: thumbnail.alt,
      width: Number(thumbnail.getAttribute('width')),
      height: Number(thumbnail.getAttribute('height')),
    })
    modal.showModal()
  }

  function restoreFocus() {
    setPhoto(null)
    trigger.current?.focus({ preventScroll: true })
    trigger.current = null
  }

  return (
    <>
      <div className="gallery-scroll" role="region" aria-label="More apartment photos" tabIndex={0}>
        <div className="gallery-masonry columns-2 gap-(--space-4)" onClick={openPhoto}>
          {children}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-label="Full-size apartment photo"
        onClose={restoreFocus}
      >
        <form method="dialog" className="gallery-dialog-actions">
          <button type="submit" className="button">
            <IconX size={16} aria-hidden="true" /> Close
          </button>
        </form>
        {photo && <Image {...photo} unoptimized loading="eager" />}
      </dialog>
    </>
  )
}
