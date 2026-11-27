import { useEffect, useMemo, useRef, useState } from 'react'
import { GalleryLightbox } from '../GalleryLightbox'
import { useGalleryPackedLayout } from '../../hooks/useGalleryPackedLayout'
import { useImageAspects } from '../../hooks/useImageAspects'
import { usePagination } from '../../hooks/usePagination'
import type { GalleryItem } from '../../types'

const DEFAULT_PAGE_SIZE = 8

type GalleryPanelProps = {
  title: string
  intro: string
  items: GalleryItem[]
  pageSize?: number
  /** Split items evenly across N pages (e.g. 17 → 6, 6, 5 when set to 3). */
  balancedPages?: number
  /** Cap page count; last page may include more than pageSize items. */
  maxPages?: number
  /** Max tiles per packed row (default 4). */
  maxPerRow?: number
}

export function GalleryPanel({
  title,
  intro,
  items,
  pageSize = DEFAULT_PAGE_SIZE,
  balancedPages,
  maxPages,
  maxPerRow,
}: GalleryPanelProps) {
  const { page, setPage, pageCount, slice } = usePagination(
    items,
    pageSize,
    balancedPages,
    maxPages,
  )
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [gridSize, setGridSize] = useState({ width: 0, height: 0 })

  const urls = useMemo(() => slice.map((item) => item.thumbUrl), [slice])
  const aspects = useImageAspects(urls)
  const layout = useGalleryPackedLayout(
    slice,
    aspects,
    gridSize.width,
    gridSize.height,
    maxPerRow,
  )

  const aspectsReady =
    slice.length > 0 && slice.every((item) => aspects[item.thumbUrl] != null)

  useEffect(() => {
    const node = gridRef.current
    if (!node) return

    const update = () => {
      const rect = node.getBoundingClientRect()
      setGridSize({ width: rect.width, height: rect.height })
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [page])

  return (
    <div className="panel gallery-panel">
      <header className="gallery-panel__header">
        <div className="gallery-panel__header-text">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        {pageCount > 1 ? (
          <nav
            className="gallery-panel__nav"
            aria-label={`${title} samples`}
          >
            <button
              type="button"
              className="gallery-panel__nav-btn"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <span className="gallery-panel__nav-status" aria-live="polite">
              {page + 1} / {pageCount}
            </span>
            <button
              type="button"
              className="gallery-panel__nav-btn"
              disabled={page === pageCount - 1}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </nav>
        ) : null}
      </header>

      <div
        ref={gridRef}
        className={`gallery-grid${aspectsReady && layout ? ' gallery-grid--packed' : ''}`}
      >
        {layout && aspectsReady ? (
          layout.rows.map((row, rowIndex) => (
            <ul
              key={rowIndex}
              className="gallery-row gallery-row--packed"
              style={{
                height: row.rowHeight,
                gap: row.colGap,
              }}
              role="list"
            >
              {row.cards.map(({ item, width, imageHeight }) => (
                <li
                  key={item.id}
                  className="gallery-card gallery-card--packed"
                  style={{ width, height: row.rowHeight }}
                >
                  <button
                    type="button"
                    className="gallery-card__open"
                    onClick={() => setActiveItem(item)}
                  >
                    <span className="gallery-card__media">
                      <img
                        src={item.thumbUrl}
                        alt={item.title}
                        width={Math.round(width)}
                        height={Math.round(imageHeight)}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="gallery-card__overlay" aria-hidden="true">
                        <span className="gallery-card__overlay-title">
                          {item.title}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))
        ) : (
          <ul className="gallery-row gallery-row--fallback" role="list">
            {slice.map((item) => (
              <li key={item.id} className="gallery-card">
                <button
                  type="button"
                  className="gallery-card__open"
                  onClick={() => setActiveItem(item)}
                >
                  <span className="gallery-card__media">
                    <img
                      src={item.thumbUrl}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="gallery-card__overlay" aria-hidden="true">
                      <span className="gallery-card__overlay-title">
                        {item.title}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <GalleryLightbox
        item={activeItem}
        onClose={() => setActiveItem(null)}
      />
    </div>
  )
}