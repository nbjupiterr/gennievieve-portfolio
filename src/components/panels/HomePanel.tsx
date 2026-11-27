import { PROFILE } from '../../data/site'
import { HomeTools } from '../HomeTools'
import { ProfileAvatar } from '../ProfileAvatar'

export function HomePanel() {
  return (
    <div className="panel home-panel">
      <div className="home-panel__top">
        <div className="home-panel__banner-wrap">
          <img
            className="home-panel__banner"
            src={PROFILE.bannerUrl}
            alt={`${PROFILE.name} profile banner`}
            width={1280}
            height={720}
          />
          <ProfileAvatar
            idleSrc={PROFILE.avatarIdleUrl}
            activeSrc={PROFILE.avatarUrl}
            alt={PROFILE.name}
          />
        </div>

        <div className="home-panel__identity">
          <a
            className="home-panel__handle"
            href={PROFILE.handleUrl}
            target="_blank"
            rel="noreferrer"
          >
            {PROFILE.handle}
          </a>
          <h1 className="home-panel__headline">{PROFILE.name}</h1>
          <p className="home-panel__role">{PROFILE.role}</p>
        </div>
      </div>

      <div className="home-panel__grid">
        <HomeTools />

        <div className="home-panel__about">
          <div className="home-panel__meta-card">
            <table className="meta-table">
              <tbody>
                <tr>
                  <th scope="row">loc</th>
                  <td>{PROFILE.location}</td>
                </tr>
                <tr>
                  <th scope="row">univ</th>
                  <td>{PROFILE.university}</td>
                </tr>
                <tr>
                  <th scope="row">year</th>
                  <td>{PROFILE.year}</td>
                </tr>
                <tr>
                  <th scope="row">mail</th>
                  <td>
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">phone</th>
                  <td>
                    <a href={`tel:${PROFILE.phoneTel}`}>{PROFILE.phone}</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">status</th>
                  <td>{PROFILE.status}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="home-panel__bio">{PROFILE.bio}</p>

          <div className="home-panel__about-foot">
            <div className="tag-row">
              {PROFILE.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            <ul className="link-list">
              {PROFILE.links.map((link) => (
                <li key={link.href}>
                  <a
                    className="link-pill"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}