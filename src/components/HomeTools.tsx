import { TOOL_APPS } from '../data/site'
import { ToolIcon } from './ToolIcon'

export function HomeTools() {
  return (
    <aside className="home-tools" aria-label="Applications">
      <ul className="home-tools__grid">
        {TOOL_APPS.map((tool) => (
          <li key={tool.id} className="home-tools__item">
            <button type="button" className="home-tools__icon" aria-label={tool.name}>
              <ToolIcon id={tool.id} />
              <span className="home-tools__tip" aria-hidden="true">
                {tool.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}