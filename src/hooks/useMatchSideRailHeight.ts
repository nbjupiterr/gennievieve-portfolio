import { useEffect } from 'react'

const WIDE_LAYOUT_MQ = '(min-width: 900px)'

export function useMatchSideRailHeight(columns: HTMLElement | null) {
  useEffect(() => {
    if (!columns) return

    const mq = window.matchMedia(WIDE_LAYOUT_MQ)
    const main = columns.querySelector<HTMLElement>('.desktop__main')
    const side = columns.querySelector<HTMLElement>('.desktop__side')
    if (!main || !side) return

    let raf = 0

    const sync = () => {
      if (!mq.matches) {
        columns.style.removeProperty('minHeight')
        main.style.removeProperty('minHeight')
        side.style.removeProperty('minHeight')
        return
      }

      columns.style.removeProperty('minHeight')
      main.style.removeProperty('minHeight')
      side.style.removeProperty('minHeight')

      const height = Math.max(main.offsetHeight, side.offsetHeight)
      if (height > 0) {
        const px = `${height}px`
        columns.style.minHeight = px
        main.style.minHeight = px
        side.style.minHeight = px
      }
    }

    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(sync)
      })
    }

    schedule()

    const ro = new ResizeObserver(schedule)
    ro.observe(main)
    ro.observe(side)
    columns.querySelectorAll('.now-playing__spotify').forEach((node) => {
      ro.observe(node)
    })

    const onResize = () => schedule()
    mq.addEventListener('change', onResize)
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)

    columns.querySelectorAll('.desktop__main img').forEach((img) => {
      img.addEventListener('load', onResize, { once: true })
    })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mq.removeEventListener('change', onResize)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
      columns.style.removeProperty('minHeight')
      main.style.removeProperty('minHeight')
      side.style.removeProperty('minHeight')
    }
  }, [columns])
}