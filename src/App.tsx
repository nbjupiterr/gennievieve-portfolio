import { useEffect, useMemo, useState } from 'react'
import { useDragOffset } from './hooks/useDragOffset'
import { useMatchSideRailHeight } from './hooks/useMatchSideRailHeight'
import {
  GALLERIES,
  PROFILE,
  RESUME_PDF,
  TABS,
  UPDATE_LOG,
} from './data/site'
import { MetaClock } from './components/MetaClock'
import { SocialIcon } from './components/SocialIcon'
import { TabStrip } from './components/TabStrip'
import { Window } from './components/Window'
import { HomePanel } from './components/panels/HomePanel'
import { GalleryPanel } from './components/panels/GalleryPanel'
import type { TabId } from './types'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const [tabOpen, setTabOpen] = useState(false)

  const popupTab = tabOpen && activeTab !== 'home' ? activeTab : null
  const activeMeta = TABS.find((t) => t.id === (popupTab ?? activeTab))!

  const openTab = (id: TabId) => {
    setActiveTab(id)
    setTabOpen(id !== 'home')
  }

  const closePopup = () => {
    setTabOpen(false)
    setActiveTab('home')
  }

  const {
    offset: popupOffset,
    reset: resetPopupOffset,
    onTitleBarPointerDown,
  } = useDragOffset()

  useEffect(() => {
    if (popupTab) resetPopupOffset()
  }, [popupTab, resetPopupOffset])

  const popupPanel = useMemo(() => {
    if (!popupTab) return null
    switch (popupTab) {
      case 'illustrations':
        return (
          <GalleryPanel
            key="illustrations"
            title="Illustrations"
            intro="Personal and client work — inks, characters, editorial."
            items={GALLERIES.illustrations}
          />
        )
      case 'models3d':
        return (
          <GalleryPanel
            key="models3d"
            title="3D Models"
            intro="Props, materials, and environment blocks."
            items={GALLERIES.models3d}
          />
        )
      case 'graphic':
        return (
          <GalleryPanel
            key="graphic"
            title="Graphic Design"
            intro="Print, identity, and layout experiments."
            items={GALLERIES.graphic}
            maxPerRow={3}
          />
        )
      case 'ui':
        return (
          <GalleryPanel
            key="ui"
            title="UI / Front-end Design"
            intro="Interfaces, flows, and design systems."
            items={GALLERIES.ui}
            maxPerRow={3}
          />
        )
      default:
        return null
    }
  }, [popupTab])

  const [columnsEl, setColumnsEl] = useState<HTMLDivElement | null>(null)
  useMatchSideRailHeight(columnsEl)

  return (
    <div className="desktop">
      <div className="desktop__layout">
        <div ref={setColumnsEl} className="desktop__columns">
        <Window title="portfolio" className="desktop__main" showControls>
          <div className="tab-shell main-fit">
            <TabStrip tabs={TABS} active={activeTab} onSelect={openTab} />
            <div
              className="tab-panel tab-panel--profile"
              role="tabpanel"
              id="panel-home"
              aria-labelledby="tab-home"
            >
              <div className="tab-panel__content tab-panel__content--profile">
                <HomePanel />
              </div>
            </div>
          </div>
        </Window>

        <aside className="desktop__side">
          <Window title="nav" width="100%">
            <nav className="sitemap">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`sitemap__link ${
                    tab.id === activeTab ? 'is-active' : ''
                  }`}
                  onClick={() => openTab(tab.id)}
                >
                  <span className="sitemap__bullet" aria-hidden="true" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </Window>

          <Window title="extras" className="desktop__side-extras" width="100%">
            <div className="widget-block widget-block--clock">
              <p className="widget-block__label">time</p>
              <p className="extras-clock">
                <MetaClock
                  timeZone={PROFILE.timeZoneIana}
                  label={PROFILE.timeZoneLabel}
                />
              </p>
            </div>
            <div className="widget-block">
              <p className="widget-block__label">webring</p>
              <div className="widget-block__webring">
                <button type="button">[ Prev ]</button>
                <button type="button">[ Next ]</button>
              </div>
            </div>
            <div className="update-log">
              <p className="update-log__title">updates</p>
              <ul>
                {UPDATE_LOG.map((entry) => (
                  <li key={entry.date}>
                    <span>{entry.date}:</span> {entry.text}
                  </li>
                ))}
              </ul>
            </div>
          </Window>
        </aside>
        </div>
      </div>

      <div className="desktop__dock">
        <Window title="social" className="dock-window">
          <ul className="social-dock">
            {PROFILE.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                >
                  <SocialIcon icon={link.icon} />
                </a>
              </li>
            ))}
          </ul>
        </Window>

        <Window title="info…" className="dock-window dock-window--wide">
          <p className="dock-note">
            Digital artist · UI · front-end. Hytec 3D intern · 100+ commissions ·
            BS IT at QCU.
          </p>
        </Window>

        <Window title="resume" className="dock-window">
          <a
            className="dock-status"
            href={RESUME_PDF}
            target="_blank"
            rel="noreferrer"
          >
            View résumé
          </a>
        </Window>
      </div>

      {popupTab ? (
        <div className="tab-popup-layer" role="presentation">
          <button
            type="button"
            className="tab-popup-layer__scrim"
            aria-label="Close section window"
            onClick={closePopup}
          />
          <div
            className="tab-popup-shell"
            style={{
              transform: `translate(${popupOffset.x}px, ${popupOffset.y}px)`,
            }}
          >
            <Window
              key={popupTab}
              title={activeMeta.fileName}
              className="tab-popup"
              showControls
              draggableTitleBar
              onTitleBarPointerDown={onTitleBarPointerDown}
              onClose={closePopup}
            >
            <div
              className="tab-panel tab-panel--popup"
              role="tabpanel"
              id={`panel-${popupTab}`}
              aria-labelledby={`tab-${popupTab}`}
            >
              <div key={popupTab} className="tab-panel__content">
                {popupPanel}
              </div>
            </div>
            </Window>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default App