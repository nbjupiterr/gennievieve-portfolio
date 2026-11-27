import { useEffect } from 'react'

const WIDE_LAYOUT_MQ = '(min-width: 900px)'

export function useMatchSideRailHeight(columns: HTMLElement | null) {
  useEffect(() => {
    if (!columns) return

    const mq = window.matchMedia(WIDE_LAYOUT_MQ)
    const main = columns.querySelector<HTMLElement>('.desktop__main')
    const side = columns.querySelector<HTMLElement>('.desktop__side')
    if (!main || !side) return

    const sync = () => {
      if (!mq.matches) {
        side.style.removeProperty('minHeight')
        return
      }
      const height = main.offsetHeight
      if (height > 0) {
        side.style.minHeight = `${height}px`
      }
    }

    sync()
    const t = window.setTimeout(sync, 0)

    const ro = new ResizeObserver(sync)
    ro.observe(main)

    const onResize = () => sync()
    mq.addEventListener('change', onResize)
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)

    columns.querySelectorAll('.desktop__main img').forEach((img) => {
      img.addEventListener('load', onResize, { once: true })
    })

    return () => {
      window.clearTimeout(t)
      ro.disconnect()
      mq.removeEventListener('change', onResize)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
      side.style.removeProperty('minHeight')
    }
  }, [columns])
}