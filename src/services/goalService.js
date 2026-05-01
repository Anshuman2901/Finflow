/**
 * goalService.js
 * ─────────────────────────────────────────────────────────────
 * Service layer for savings goal CRUD operations.
 *
 * PRIMARY:   JSON Server  → http://localhost:3001/goals
 * FALLBACK:  localStorage → automatic when server not running
 *
 * Same dual-mode pattern as budgetService.js.
 */

import axios from 'axios'

const BASE_URL  = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/goals`
const LOCAL_KEY = 'finflow_goals'

const localGet  = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') } catch { return [] } }
const localSave = (d) => localStorage.setItem(LOCAL_KEY, JSON.stringify(d))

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

export const goalService = {
  /** GET /goals */
  async getAll() {
    return tryServer(
      async () => { const { data } = await axios.get(BASE_URL); return data },
      () => localGet()
    )
  },

  /** POST /goals */
  async create(goal) {
    return tryServer(
      async () => { const { data } = await axios.post(BASE_URL, goal); return data },
      () => {
        const all = localGet()
        all.push(goal)
        localSave(all)
        return goal
      }
    )
  },

  /** PATCH /goals/:id  (partial update — e.g. update current amount only) */
  async patch(id, updates) {
    return tryServer(
      async () => { const { data } = await axios.patch(`${BASE_URL}/${id}`, updates); return data },
      () => {
        const all = localGet()
        const idx = all.findIndex(g => g.id === id)
        if (idx !== -1) { all[idx] = { ...all[idx], ...updates }; localSave(all) }
        return all[idx]
      }
    )
  },

  /** DELETE /goals/:id */
  async remove(id) {
    return tryServer(
      async () => { await axios.delete(`${BASE_URL}/${id}`); return id },
      () => {
        const all = localGet().filter(g => g.id !== id)
        localSave(all)
        return id
      }
    )
  },
}
