import type { TabId, TabMeta } from '../types'

type TabStripProps = {
  tabs: TabMeta[]
  active: TabId
  onSelect: (id: TabId) => void
}

export function TabStrip({ tabs, active, onSelect }: TabStripProps) {
  return (
    <div className="tab-strip" role="tablist" aria-label="Portfolio sections">
      {tabs.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            className={`tab-strip__tab ${selected ? 'is-active' : ''}`}
            onClick={() => onSelect(tab.id)}
          >
            <span className="tab-strip__label">{tab.label}</span>
            {selected ? (
              <span className="tab-strip__file">{tab.fileName}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}