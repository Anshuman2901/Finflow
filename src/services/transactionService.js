/**
 * transactionService.js
 * PRIMARY:  JSON Server → http://localhost:3001/transactions
 * FALLBACK: localStorage → automatic when server not running
 */
import axios from 'axios'

const BASE_URL  = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/transactions`
const LOCAL_KEY = 'finflow_transactions'

const localGet  = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') } catch { return [] } }
const localSave = (d) => localStorage.setItem(LOCAL_KEY, JSON.stringify(d))

async function tryServer(fn, fallback) {
  if (import.meta.env.VITE_USE_MOCK_SERVER === 'false') {
    return fallback()
  }
  try {
    return await Promise.race([fn(), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 2000))])
  } catch {
    return fallback()
  }
}

export const transactionService = {
  async getAll() {
    return tryServer(async () => { const { data } = await axios.get(BASE_URL); return data }, () => localGet())
  },
  async getById(id) {
    return tryServer(async () => { const { data } = await axios.get(`${BASE_URL}/${id}`); return data }, () => localGet().find(t => t.id === id) || null)
  },
  async create(tx) {
    return tryServer(async () => { const { data } = await axios.post(BASE_URL, tx); return data }, () => { const all = localGet(); all.unshift(tx); localSave(all); return tx })
  },
  async update(id, tx) {
    return tryServer(async () => { const { data } = await axios.put(`${BASE_URL}/${id}`, tx); return data }, () => { const all = localGet(); const i = all.findIndex(t => t.id === id); if (i !== -1) { all[i] = { ...all[i], ...tx }; localSave(all) } return all[i] })
  },
  async remove(id) {
    return tryServer(async () => { await axios.delete(`${BASE_URL}/${id}`); return id }, () => { localSave(localGet().filter(t => t.id !== id)); return id })
  },
  async saveAll(transactions) { localSave(transactions); return transactions },
}
