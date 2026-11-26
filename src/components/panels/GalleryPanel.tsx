import type { GalleryItem } from '../../types'

type GalleryPanelProps = {
  title: string
  intro: string
  items: GalleryItem[]
}

export function GalleryPanel({ title, intro, items }: GalleryPanelProps) {
  return (
    <div className="panel gallery-panel">
      <header className="gallery-panel__header">
        <h2>{title}</h2>
        <p>{intro}</p>
      </header>

      <ul className="gallery-grid">
        {items.map((item) => (
          <li key={item.id} className="gallery-card">
            <button type="button" className="gallery-card__open">
              <img src={item.thumbUrl} alt="" width={400} height={300} />
              <span className="gallery-card__meta">
                <strong>{item.title}</strong>
                <span>{item.year}</span>
              </span>
              <span className="gallery-card__tags">
                {item.tags.join(' · ')}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="gallery-panel__hint">
        Cards are placeholders — wire click to lightbox or external case study
        URLs next.
      </p>
    </div>
  )
}