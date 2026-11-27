import { NOW_PLAYING } from '../data/site'

function IconPrev() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6 6h2v12H6V6zm3.5 6L18 18V6L9.5 12z"
      />
    </svg>
  )
}

function IconPause() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true">
      <path fill="currentColor" d="M7 5h3v14H7V5zm7 0h3v14h-3V5z" />
    </svg>
  )
}

function IconNext() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 6h2v12h-2V6zM6 6v12l8.5-6L6 6z"
      />
    </svg>
  )
}

export function NowPlaying() {
  const {
    id: activeId,
    title,
    artist,
    album,
    coverUrl,
    href,
    elapsed,
    remaining,
    progress,
    playlistTitle,
    playlist,
  } = NOW_PLAYING

  const titleBlock = (
    <>
      <p className="now-playing__track">{title}</p>
      <p className="now-playing__artist">
        {artist}
        {album ? ` · ${album}` : ''}
      </p>
    </>
  )

  return (
    <section className="now-playing" aria-label="Now playing">
      <div className="now-playing__card">
        <div className="now-playing__cover" aria-hidden="true">
          <div className="now-playing__disc">
            <img
              className="now-playing__disc-label"
              src={coverUrl}
              alt=""
              width={52}
              height={52}
              loading="lazy"
              decoding="async"
            />
            <span className="now-playing__disc-hole" />
          </div>
        </div>

        <div className="now-playing__meta">
          {href ? (
            <a
              className="now-playing__link"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              {titleBlock}
            </a>
          ) : (
            titleBlock
          )}
        </div>

        <div className="now-playing__scrub" aria-hidden="true">
          <div className="now-playing__progress">
            <span
              className="now-playing__progress-fill"
              style={{ width: `${progress}%` }}
            />
            <span
              className="now-playing__progress-knob"
              style={{ left: `${progress}%` }}
            />
          </div>
          <div className="now-playing__times">
            <span>{elapsed}</span>
            <span>{remaining}</span>
          </div>
        </div>

        <div className="now-playing__transport" aria-hidden="true">
          <button
            type="button"
            tabIndex={-1}
            className="now-playing__transport-btn"
          >
            <IconPrev />
          </button>
          <button
            type="button"
            tabIndex={-1}
            className="now-playing__transport-btn now-playing__transport-btn--primary"
          >
            <IconPause />
          </button>
          <button
            type="button"
            tabIndex={-1}
            className="now-playing__transport-btn"
          >
            <IconNext />
          </button>
        </div>
      </div>

      {playlist.length > 0 ? (
        <div className="now-playing__playlist">
          <p className="now-playing__playlist-title">{playlistTitle}</p>
          <ol className="now-playing__playlist-list">
            {playlist.map((item) => {
              const isActive = item.id === activeId
              return (
                <li
                  key={item.id}
                  className={`now-playing__playlist-row${
                    isActive ? ' is-active' : ''
                  }`}
                >
                  <span className="now-playing__playlist-row-main">
                    <span className="now-playing__playlist-track">
                      {item.title}
                    </span>
                    <span className="now-playing__playlist-artist">
                      {item.artist}
                    </span>
                  </span>
                  <span className="now-playing__playlist-duration">
                    {item.duration}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      ) : null}
    </section>
  )
}