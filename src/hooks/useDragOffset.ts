import { useCallback, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

export type DragOffset = { x: number; y: number }

const ZERO: DragOffset = { x: 0, y: 0 }

function isDragIgnoredTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return Boolean(target.closest('button, a, input, textarea, select'))
}

export function useDragOffset() {
  const [offset, setOffset] = useState<DragOffset>(ZERO)
  const offsetRef = useRef(offset)
  offsetRef.current = offset

  const reset = useCallback(() => setOffset(ZERO), [])

  const onTitleBarPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) return
      if (isDragIgnoredTarget(event.target)) return

      const titleBar = event.currentTarget
      titleBar.setPointerCapture(event.pointerId)

      const startX = event.clientX
      const startY = event.clientY
      const base = offsetRef.current

      const onMove = (moveEvent: PointerEvent) => {
        setOffset({
          x: base.x + moveEvent.clientX - startX,
          y: base.y + moveEvent.clientY - startY,
        })
      }

      const onUp = (upEvent: PointerEvent) => {
        titleBar.releasePointerCapture(upEvent.pointerId)
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onUp)
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    },
    [],
  )

  return { offset, reset, onTitleBarPointerDown }
}