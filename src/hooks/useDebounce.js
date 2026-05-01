import { useState, useEffect } from 'react'

/**
 * useDebounce — delays updating a value until user stops typing.
 * Used in search inputs to avoid excessive filtering on every keystroke.
 */
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
