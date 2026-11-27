import { useMemo } from 'react'
import type { GalleryItem } from '../types'

export const GALLERY_META_H = 0
export const GALLERY_COL_GAP = 12
export const GALLERY_ROW_GAP = 14
const MAX_PER_ROW = 4

export type PackedCardLayout = {
  item: GalleryItem
  width: number
  imageHeight: number
}

export type PackedRowLayout = {
  cards: PackedCardLayout[]
  rowHeight: number
  colGap: number
}

export type PackedGalleryLayout = {
  rows: PackedRowLayout[]
  rowGap: number
  imageHeight: number
}

function chunkRows<T>(items: T[], maxPerRow: number): T[][] {
  const n = items.length
  if (n <= maxPerRow) return [items]

  // Avoid a single orphan on the last row (5 → 3+2, not 4+1).
  if (n % maxPerRow === 1) {
    const rowCount = Math.ceil(n / maxPerRow)
    const rows: T[][] = []
    const base = Math.floor(n / rowCount)
    const extra = n % rowCount
    let i = 0
    for (let r = 0; r < rowCount; r++) {
      const size = base + (r < extra ? 1 : 0)
      rows.push(items.slice(i, i + size))
      i += size
    }
    return rows
  }

  const rows: T[][] = []
  for (let i = 0; i < n; i += maxPerRow) {
    rows.push(items.slice(i, i + maxPerRow))
  }

  // 6-up grids read taller as 3+3, not 4+2.
  if (
    rows.length === 2 &&
    rows[0].length === maxPerRow &&
    rows[1].length === 2
  ) {
    const half = n / 2
    return [items.slice(0, half), items.slice(half)]
  }

  return rows
}

function aspectSum(row: GalleryItem[], aspects: Record<string, number>) {
  return row.reduce((sum, item) => sum + (aspects[item.thumbUrl] ?? 1), 0)
}

function maxImageHeightForWidth(
  row: GalleryItem[],
  aspects: Record<string, number>,
  width: number,
) {
  const n = row.length
  const sum = aspectSum(row, aspects)
  if (sum <= 0) return 1
  const gaps = Math.max(0, n - 1) * GALLERY_COL_GAP
  return (width - gaps) / sum
}

export function computePackedGalleryLayout(
  items: GalleryItem[],
  aspects: Record<string, number>,
  width: number,
  height: number,
  maxPerRow = MAX_PER_ROW,
  scrollable = false,
): PackedGalleryLayout | null {
  if (width <= 0 || items.length === 0) return null
  if (!scrollable && height <= 0) return null

  const rows = chunkRows(items, maxPerRow)
  const rowCount = rows.length

  const idealHeights = rows.map((row) =>
    maxImageHeightForWidth(row, aspects, width),
  )
  const idealTotal = idealHeights.reduce((sum, h) => sum + h, 0)
  if (!Number.isFinite(idealTotal) || idealTotal <= 0) return null

  let rowHeights: number[]

  if (scrollable) {
    rowHeights = idealHeights
  } else {
    const metaBlock = rowCount * GALLERY_META_H
    const rowGapsTotal = Math.max(0, rowCount - 1) * GALLERY_ROW_GAP
    const imageBudget = height - metaBlock - rowGapsTotal

    if (imageBudget <= 0) return null

    const scale =
      idealTotal > imageBudget ? imageBudget / idealTotal : 1
    rowHeights = idealHeights.map((h) => h * scale)
  }

  if (rowHeights.some((h) => h <= 0)) return null

  const packedRows: PackedRowLayout[] = rows.map((row, rowIndex) => {
    const imageHeight = rowHeights[rowIndex]
    const n = row.length
    const cards: PackedCardLayout[] = row.map((item) => {
      const aspect = aspects[item.thumbUrl] ?? 1
      return {
        item,
        width: imageHeight * aspect,
        imageHeight,
      }
    })

    return {
      cards,
      rowHeight: imageHeight + GALLERY_META_H,
      colGap: n > 1 ? GALLERY_COL_GAP : 0,
    }
  })

  return {
    rows: packedRows,
    rowGap: GALLERY_ROW_GAP,
    imageHeight: Math.max(...rowHeights),
  }
}

function packedVisualHeight(layout: PackedGalleryLayout) {
  return layout.rows.reduce((sum, row) => sum + row.rowHeight, 0)
}

function pickPackedLayout(
  items: GalleryItem[],
  aspects: Record<string, number>,
  width: number,
  height: number,
  maxPerRow?: number,
  scrollable = false,
) {
  if (maxPerRow != null) {
    return computePackedGalleryLayout(
      items,
      aspects,
      width,
      height,
      maxPerRow,
      scrollable,
    )
  }

  const candidates = scrollable ? [4, 3] : [5, 4, 3]
  let best: PackedGalleryLayout | null = null
  let bestHeight = -1

  for (const candidate of candidates) {
    const layout = computePackedGalleryLayout(
      items,
      aspects,
      width,
      height,
      candidate,
      scrollable,
    )
    if (!layout) continue
    const visual = packedVisualHeight(layout)
    if (visual > bestHeight) {
      best = layout
      bestHeight = visual
    }
  }

  return (
    best ??
    computePackedGalleryLayout(
      items,
      aspects,
      width,
      height,
      MAX_PER_ROW,
      scrollable,
    )
  )
}

export function useGalleryPackedLayout(
  items: GalleryItem[],
  aspects: Record<string, number>,
  width: number,
  height: number,
  maxPerRow?: number,
  scrollable = false,
) {
  return useMemo(
    () =>
      pickPackedLayout(
        items,
        aspects,
        width,
        height,
        maxPerRow,
        scrollable,
      ),
    [items, aspects, width, height, maxPerRow, scrollable],
  )
}