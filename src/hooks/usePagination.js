import { useState, useMemo } from 'react'

/**
 * usePagination
 * Handles pagination logic — current page, total pages, sliced data.
 * 
 * Usage:
 *   const { page, totalPages, paginated, goTo, next, prev } = usePagination(items, 8)
 */
export function usePagination(items = [], itemsPerPage = 8) {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))

  // Reset to page 1 when items change
  const paginated = useMemo(() => {
    const start = (page - 1) * itemsPerPage
    return items.slice(start, start + itemsPerPage)
  }, [items, page, itemsPerPage])

  const goTo = (p) => setPage(Math.min(Math.max(1, p), totalPages))
  const next  = () => goTo(page + 1)
  const prev  = () => goTo(page - 1)

  return {
    page,
    totalPages,
    paginated,
    goTo,
    next,
    prev,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}
