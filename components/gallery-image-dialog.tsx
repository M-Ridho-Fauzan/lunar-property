'use client'

import { IconChevronDown, IconX } from '@tabler/icons-react'
import Image from 'next/image'
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react'

type FullImage = { src: string; alt: string; width: number; height: number }

export function GalleryImageDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLAnchorElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const scrollHint = useRef<HTMLButtonElement>(null)
  const scrollAreaId = useId()
  const [photo, setPhoto] = useState<FullImage | null>(null)
  const [canScroll, setCanScroll] = useState(false)

  useEffect(() => {
    const area = scrollArea.current
    const masonry = area?.firstElementChild
    if (!area || !masonry) return

    function updateHint() {
      if (!area) return
      const hasMore = area.scrollHeight - area.clientHeight - area.scrollTop > 1
      if (!hasMore && document.activeElement === scrollHint.current) {
        area.focus({ preventScroll: true })
      }
      setCanScroll(hasMore)
    }

    const resize = new ResizeObserver(updateHint)
    resize.observe(area)
    resize.observe(masonry)
    area.addEventListener('scroll', updateHint, { passive: true })
    return () => {
      area.removeEventListener('scroll', updateHint)
      resize.disconnect()
    }
  }, [])

  function scrollPhotos() {
    const area = scrollArea.current
    if (!area) return
    area.scrollBy({
      top: area.clientHeight * 0.8,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }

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
      <div className="gallery-scroll-frame">
        <div ref={scrollArea} id={scrollAreaId} className="gallery-scroll" role="region" aria-label="More apartment photos" tabIndex={0}>
          <div className="gallery-masonry columns-2 gap-(--space-4)" onClick={openPhoto}>
            {children}
          </div>
        </div>
        {canScroll && (
          <button
            ref={scrollHint}
            type="button"
            className="button gallery-scroll-hint"
            aria-controls={scrollAreaId}
            aria-label="Scroll to more apartment photos"
            onClick={scrollPhotos}
          >
            Scroll <IconChevronDown size={16} aria-hidden="true" />
          </button>
        )}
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
