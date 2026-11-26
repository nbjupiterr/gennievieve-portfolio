import type { ReactNode } from 'react'

type WindowProps = {
  title: string
  className?: string
  children: ReactNode
  /** decorative window controls */
  showControls?: boolean
  width?: string
}

export function Window({
  title,
  className = '',
  children,
  showControls = true,
  width,
}: WindowProps) {
  return (
    <section
      className={`os-window ${className}`.trim()}
      style={width ? { width } : undefined}
    >
      <header className="os-window__titlebar">
        <span className="os-window__title">{title}</span>
        {showControls && (
          <div className="os-window__controls" aria-hidden="true">
            <span className="os-btn os-btn--min" title="Minimize" />
            <span className="os-btn os-btn--max" title="Maximize" />
            <span className="os-btn os-btn--close" title="Close">
              ×
            </span>
          </div>
        )}
      </header>
      <div className="os-window__body">{children}</div>
    </section>
  )
}