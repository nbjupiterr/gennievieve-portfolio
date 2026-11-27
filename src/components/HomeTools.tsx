import { TOOL_APPS } from '../data/site'
import { ToolIcon } from './ToolIcon'

export function HomeTools() {
  return (
    <aside className="home-tools" aria-label="Applications">
      <ul className="home-tools__grid">
        {TOOL_APPS.map((tool) => (
          <li key={tool.id} className="home-tools__item">
            <span className="home-tools__icon" title={tool.name}>
              <ToolIcon id={tool.id} />
              <span className="visually-hidden">{tool.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </aside>
  )
}