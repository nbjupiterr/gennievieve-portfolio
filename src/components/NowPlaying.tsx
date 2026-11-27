import { NOW_PLAYING } from '../data/site'

export function NowPlaying() {
  const { title, artist, album, coverUrl, href, note } = NOW_PLAYING

  const meta = (
    <>
      <p className="now-playing__track">{title}</p>
      <p className="now-playing__artist">{artist}</p>
      {album ? <p className="now-playing__album">{album}</p> : null}
    </>
  )

  return (
    <div className="now-playing">
      <div className="now-playing__main">
        <div className="now-playing__art-wrap" aria-hidden="true">
          <div className="now-playing__disc">
            <img
              className="now-playing__disc-label"
              src={coverUrl}
              alt=""
              width={40}
              height={40}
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
              {meta}
            </a>
          ) : (
            meta
          )}
        </div>
      </div>
      <div className="now-playing__progress" aria-hidden="true">
        <span className="now-playing__progress-fill" />
      </div>
      <p className="now-playing__note">{note}</p>
    </div>
  )
}