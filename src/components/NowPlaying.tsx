import { NOW_PLAYING } from '../data/site'

export function NowPlaying() {
  const { playlistTitle, spotifyEmbedSrc, href } = NOW_PLAYING

  return (
    <section className="now-playing" aria-label="Now playing">
      <p className="now-playing__label">{playlistTitle}</p>
      <div className="now-playing__embed">
        <iframe
          title={`Spotify — ${playlistTitle}`}
          src={spotifyEmbedSrc}
          className="now-playing__spotify"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      {href ? (
        <a
          className="now-playing__open"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          Open in Spotify
        </a>
      ) : null}
    </section>
  )
}