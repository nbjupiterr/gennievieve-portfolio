import { PROFILE } from '../../data/site'
import { MetaClock } from '../MetaClock'
import { ProfileAvatar } from '../ProfileAvatar'

export function HomePanel() {
  return (
    <div className="panel home-panel">
      <div className="home-panel__banner-wrap">
        <img
          className="home-panel__banner"
          src={PROFILE.bannerUrl}
          alt=""
          width={900}
          height={240}
        />
        <ProfileAvatar
          idleSrc={PROFILE.avatarIdleUrl}
          activeSrc={PROFILE.avatarUrl}
          alt="Gennievieve Begonia"
        />
      </div>

      <h1 className="home-panel__headline">Gennievieve&apos;s Portfolio</h1>

      <div className="home-panel__grid">
        <aside className="home-panel__thumbs" aria-label="Featured thumbnails">
          {[1, 2, 3, 4].map((n) => (
            <img
              key={n}
              src={`https://picsum.photos/seed/thumb-${n}/120/90?grayscale`}
              alt=""
              width={120}
              height={90}
            />
          ))}
        </aside>

        <div className="home-panel__about dashed-box">
          <table className="meta-table">
            <tbody>
              <tr>
                <th scope="row">name</th>
                <td>{PROFILE.name}</td>
              </tr>
              <tr>
                <th scope="row">handle</th>
                <td>
                  <a
                    href={PROFILE.handleUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {PROFILE.handle}
                  </a>
                </td>
              </tr>
              <tr>
                <th scope="row">role</th>
                <td>{PROFILE.role}</td>
              </tr>
              <tr>
                <th scope="row">loc</th>
                <td>{PROFILE.location}</td>
              </tr>
              <tr>
                <th scope="row">tz</th>
                <td>
                  <MetaClock
                    timeZone={PROFILE.timeZoneIana}
                    label={PROFILE.timeZoneLabel}
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <p className="home-panel__bio">{PROFILE.bio}</p>

          <div className="tag-row">
            {PROFILE.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                [{tag}]
              </span>
            ))}
          </div>

          <ul className="link-list">
            {PROFILE.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="home-panel__footer">© 2026 — edit in src/data/site.ts</p>
    </div>
  )
}