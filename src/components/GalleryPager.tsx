type GalleryPagerProps = {
  page: number
  pageCount: number
  onPage: (page: number) => void
  label?: string
}

export function GalleryPager({
  page,
  pageCount,
  onPage,
  label = 'Gallery pages',
}: GalleryPagerProps) {
  if (pageCount <= 1) return null

  return (
    <nav className="gallery-pager" aria-label={label}>
      <button
        type="button"
        className="gallery-pager__nav"
        disabled={page === 0}
        onClick={() => onPage(page - 1)}
      >
        &lt;
      </button>
      {Array.from({ length: pageCount }, (_, index) => (
        <button
          key={index}
          type="button"
          className={`gallery-pager__page ${
            index === page ? 'is-active' : ''
          }`}
          aria-current={index === page ? 'page' : undefined}
          onClick={() => onPage(index)}
        >
          {index + 1}
        </button>
      ))}
      <button
        type="button"
        className="gallery-pager__nav"
        disabled={page === pageCount - 1}
        onClick={() => onPage(page + 1)}
      >
        &gt;
      </button>
    </nav>
  )
}