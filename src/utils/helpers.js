/**
 * utils/helpers.js
 * Pure utility functions — no side effects, easily testable.
 */

/** Generate a unique ID */
export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2)

/** Format a number as currency */
export const formatCurrency = (amount, symbol = '₹') =>
  `${symbol}${Math.abs(Number(amount)).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`

/** Format a date string to readable form */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
}

/** Get YYYY-MM for a date */
export const getYearMonth = (dateStr) => dateStr?.slice(0, 7) || ''

/** Get last N months as array of { key: 'YYYY-MM', label: 'Jan' } */
export const getLastNMonths = (n = 6) => {
  const months = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(1)
    d.setMonth(d.getMonth() - i)
    months.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleString('default', { month: 'short' }),
    })
  }
  return months
}

/** Clamp a value between min and max */
export const clamp = (val, min = 0, max = 100) => Math.min(max, Math.max(min, val))

/** Group transactions by category and sum amounts */
export const groupByCategory = (transactions, type = 'expense') => {
  const map = {}
  transactions
    .filter(t => t.type === type)
    .forEach(t => {
      map[t.category] = (map[t.category] || 0) + Number(t.amount)
    })
  return Object.entries(map)
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total)
}

/** Sum transactions of a given type in a given year-month */
export const sumByMonth = (transactions, monthKey, type) =>
  transactions
    .filter(t => t.type === type && t.date?.startsWith(monthKey))
    .reduce((s, t) => s + Number(t.amount), 0)

/** Debounce a function */
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/** Truncate long strings */
export const truncate = (str, n = 24) =>
  str?.length > n ? str.slice(0, n) + '…' : str

/** Capitalize first letter */
export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : ''

/** Get current YYYY-MM */
export const currentYM = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

/** Get greeting based on hour */
export const getGreeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

/** Export array of objects to CSV and download */
export const exportToCSV = (data, filename = 'export.csv') => {
  if (!data.length) return
  const headers = Object.keys(data[0]).join(',')
  const rows    = data.map(row => Object.values(row).map(v => `"${v}"`).join(',')).join('\n')
  const blob    = new Blob([headers + '\n' + rows], { type: 'text/csv' })
  const url     = URL.createObjectURL(blob)
  const a       = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}
