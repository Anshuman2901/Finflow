/**
 * budgetService.js
 * ─────────────────────────────────────────────────────────────
 * Service layer for budget CRUD operations.
 *
 * PRIMARY:   JSON Server  → http://localhost:3001/budgets
 * FALLBACK:  localStorage → used when JSON Server is not running
 *
 * This dual-mode design means the app works:
 *   • In development  → with `npm run server` (JSON Server)
 *   • In production   → with localStorage persistence
 *
 * Architecture (viva point):
 *   UI Component → Redux Slice → budgetService → JSON Server / localStorage
 */

import axios from 'axios'

const BASE_URL   = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/budgets`
const LOCAL_KEY  = 'finflow_budgets'

/** Generic localStorage fallback helpers */
const localGet  = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') } catch { return [] } }
const localSave = (d) => localStorage.setItem(LOCAL_KEY, JSON.stringify(d))

/** Try JSON Server first, fall back to localStorage silently */
async function tryServer(fn, fallback) {
  if (import.meta.env.VITE_USE_MOCK_SERVER === 'false') {
    return fallback()
  }
  try {
    const result = await Promise.race([
      fn(),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 2000)),
    ])
    return result
  } catch {
    return fallback()
  }
}

export const budgetService = {
  /** GET /budgets */
  async getAll() {
    return tryServer(
      async () => {
        const { data } = await axios.get(BASE_URL)
        return data
      },
      () => localGet()
    )
  },

  /** POST /budgets */
  async create(budget) {
    return tryServer(
      async () => {
        const { data } = await axios.post(BASE_URL, budget)
        return data
      },
      () => {
        const all = localGet()
        all.push(budget)
        localSave(all)
        return budget
      }
    )
  },

  /** PUT /budgets/:id */
  async update(id, budget) {
    return tryServer(
      async () => {
        const { data } = await axios.put(`${BASE_URL}/${id}`, budget)
        return data
      },
      () => {
        const all = localGet()
        const idx = all.findIndex(b => b.id === id)
        if (idx !== -1) { all[idx] = { ...all[idx], ...budget }; localSave(all) }
        return all[idx]
      }
    )
  },

  /** DELETE /budgets/:id */
  async remove(id) {
    return tryServer(
      async () => {
        await axios.delete(`${BASE_URL}/${id}`)
        return id
      },
      () => {
        const all = localGet().filter(b => b.id !== id)
        localSave(all)
        return id
      }
    )
  },
}
