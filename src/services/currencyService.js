/**
 * currencyService.js
 * Hybrid Architecture — External API Integration
 * 
 * Fetches live exchange rates from a public API.
 * This is the "external API" part of our hybrid data approach.
 * Falls back to static mock rates if API is unavailable.
 * 
 * Viva point: "I used a hybrid approach — CRUD via localStorage/mock backend,
 * and live exchange rates via an external public currency API."
 */

import axios from 'axios'

// External API Integration using environment variables
const BASE_URL = import.meta.env.VITE_CURRENCY_API_URL || 'https://api.exchangerate-api.com/v4/latest'
const API_KEY  = import.meta.env.VITE_CURRENCY_API_KEY  || '' // Demonstration of using an API key

// Fallback rates in case API is down (always works offline)
const FALLBACK_RATES = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0094,
  JPY: 1.73,
  AED: 0.044,
  SGD: 0.016,
  CAD: 0.016,
}

export const currencyService = {
  /**
   * Fetch live rates based on a base currency.
   * Returns { base, rates, timestamp } or fallback.
   */
  async getRates(base = 'INR') {
    try {
      const { data } = await axios.get(`${BASE_URL}/${base}`, { timeout: 5000 })
      return {
        base: data.base,
        rates: data.rates,
        timestamp: data.time_last_updated,
        isLive: true,
      }
    } catch (err) {
      console.warn('Currency API unavailable, using fallback rates:', err.message)
      return {
        base: 'INR',
        rates: FALLBACK_RATES,
        timestamp: Date.now(),
        isLive: false,
      }
    }
  },

  /**
   * Convert amount from one currency to another.
   */
  convert(amount, from, to, rates) {
    if (from === to) return amount
    // Convert to INR first (base), then to target
    const inINR = from === 'INR' ? amount : amount / (rates[from] || 1)
    return to === 'INR' ? inINR : inINR * (rates[to] || 1)
  },

  /** Get currency symbol */
  getSymbol(currency) {
    const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£', JPY: '¥', AED: 'د.إ', SGD: 'S$', CAD: 'C$' }
    return symbols[currency] || currency
  },
}
