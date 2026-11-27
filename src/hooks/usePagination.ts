import { useEffect, useMemo, useState } from 'react'

function balancedSlice<T>(items: T[], page: number, pageCount: number): T[] {
  const total = items.length
  if (total === 0) return []

  const pages = Math.max(1, pageCount)
  const base = Math.floor(total / pages)
  const extra = total % pages

  let start = 0
  for (let p = 0; p < page; p++) {
    start += base + (p < extra ? 1 : 0)
  }

  const size = base + (page < extra ? 1 : 0)
  return items.slice(start, start + size)
}

export function usePagination<T>(
  items: T[],
  pageSize: number,
  balancedPageCount?: number,
) {
  const [page, setPage] = useState(0)

  const pageCount = useMemo(() => {
    if (balancedPageCount != null) {
      return Math.max(1, Math.min(balancedPageCount, items.length || 1))
    }
    return Math.max(1, Math.ceil(items.length / pageSize))
  }, [items.length, pageSize, balancedPageCount])

  useEffect(() => {
    setPage(0)
  }, [items, pageSize, balancedPageCount])

  useEffect(() => {
    if (page > pageCount - 1) {
      setPage(Math.max(0, pageCount - 1))
    }
  }, [page, pageCount])

  const slice = useMemo(() => {
    if (balancedPageCount != null) {
      return balancedSlice(items, page, pageCount)
    }
    return items.slice(page * pageSize, page * pageSize + pageSize)
  }, [items, page, pageSize, pageCount, balancedPageCount])

  return { page, setPage, pageCount, slice }
}