import { useState, useEffect, useCallback } from 'react'
import { currencyService } from '../services/currencyService'

/**
 * useCurrency — fetches live exchange rates and provides a convert helper.
 * This hook is the "external API" part of our hybrid architecture.
 */
export function useCurrency(base = 'INR') {
  const [rates, setRates]     = useState({})
  const [isLive, setIsLive]   = useState(false)
  const [loading, setLoading] = useState(true)
  const [updatedAt, setUpdatedAt] = useState(null)

  const fetchRates = useCallback(async () => {
    setLoading(true)
    const result = await currencyService.getRates(base)
    setRates(result.rates)
    setIsLive(result.isLive)
    setUpdatedAt(result.timestamp)
    setLoading(false)
  }, [base])

  useEffect(() => { fetchRates() }, [fetchRates])

  const convert = useCallback((amount, from, to) => {
    return currencyService.convert(amount, from, to, rates)
  }, [rates])

  const getSymbol = (currency) => currencyService.getSymbol(currency)

  return { rates, isLive, loading, updatedAt, convert, getSymbol, refetch: fetchRates }
}
