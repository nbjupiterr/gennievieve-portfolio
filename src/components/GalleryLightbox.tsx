import { useEffect, useRef } from 'react'
import type { GalleryItem } from '../types'

type GalleryLightboxProps = {
  item: GalleryItem | null
  onClose: () => void
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!item) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="gallery-lightbox__window os-window"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="os-window__titlebar">
          <span className="os-window__title">{item.title}</span>
          <div className="os-window__controls" aria-hidden="true">
            <span className="os-btn os-btn--min" />
            <span className="os-btn os-btn--max" />
            <button
              ref={closeRef}
              type="button"
              className="os-btn os-btn--close gallery-lightbox__close"
              title="Close"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        </header>
        <div className="gallery-lightbox__body">
          <img
            src={item.thumbUrl}
            alt={item.title}
            className="gallery-lightbox__img"
          />
        </div>
      </div>
    </div>
  )
}