import type { PointerEventHandler, ReactNode } from 'react'

type WindowProps = {
  title: string
  className?: string
  children: ReactNode
  showControls?: boolean
  width?: string
  onClose?: () => void
  draggableTitleBar?: boolean
  onTitleBarPointerDown?: PointerEventHandler<HTMLElement>
}

export function Window({
  title,
  className = '',
  children,
  showControls = true,
  width,
  onClose,
  draggableTitleBar = false,
  onTitleBarPointerDown,
}: WindowProps) {
  return (
    <section
      className={`os-window ${className}`.trim()}
      style={width ? { width } : undefined}
    >
      <header
        className={`os-window__titlebar${
          draggableTitleBar ? ' os-window__titlebar--draggable' : ''
        }`.trim()}
        onPointerDown={onTitleBarPointerDown}
      >
        <span className="os-window__title">{title}</span>
        {showControls ? (
          <div className="os-window__controls">
            <button
              type="button"
              className="os-btn os-btn--min"
              title="Minimize"
              aria-label="Minimize"
              tabIndex={-1}
              disabled
            />
            <button
              type="button"
              className="os-btn os-btn--max"
              title="Maximize"
              aria-label="Maximize"
              tabIndex={-1}
              disabled
            />
            <button
              type="button"
              className="os-btn os-btn--close"
              title="Close"
              aria-label="Close window"
              onClick={onClose}
              disabled={!onClose}
            >
              <svg
                className="os-btn__x"
                viewBox="0 0 10 10"
                width="7"
                height="7"
                aria-hidden="true"
              >
                <path
                  d="M1 1 9 9M9 1 1 9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        ) : null}
      </header>
      <div className="os-window__body">{children}</div>
    </section>
  )
}