import { createSlice } from '@reduxjs/toolkit'
import { generateId } from '../../utils/helpers'

const STORAGE_KEY = 'finflow_budgets'

const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] } }
const save = (d) => localStorage.setItem(STORAGE_KEY, JSON.stringify(d))

const budgetSlice = createSlice({
  name: 'budgets',
  initialState: { items: load() },
  reducers: {
    addBudget(state, action) {
      // If budget for category already exists, update it
      const existing = state.items.find(b => b.category === action.payload.category)
      if (existing) {
        existing.limit = action.payload.limit
      } else {
        state.items.push({ ...action.payload, id: generateId() })
      }
      save(state.items)
    },
    updateBudget(state, action) {
      const { id, data } = action.payload
      const idx = state.items.findIndex(b => b.id === id)
      if (idx !== -1) { state.items[idx] = { ...state.items[idx], ...data }; save(state.items) }
    },
    deleteBudget(state, action) {
      state.items = state.items.filter(b => b.id !== action.payload)
      save(state.items)
    },
    clearAllBudgets(state) {
      state.items = []
      save([])
    },
    loadSampleBudgets(state, action) {
      state.items = action.payload
      save(action.payload)
    },
  },
})

export const { addBudget, updateBudget, deleteBudget, clearAllBudgets, loadSampleBudgets } = budgetSlice.actions

export const selectBudgets = (s) => s.budgets.items

/**
 * Compute each budget's spent amount + percentage
 * by cross-referencing transactions
 */
export const selectBudgetsWithSpend = (state) => {
  const budgets = state.budgets.items
  const transactions = state.transactions.items
  const now = new Date()
  const ym  = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  return budgets.map(b => {
    const spent = transactions
      .filter(t => t.type === 'expense' && t.category === b.category && t.date?.startsWith(ym))
      .reduce((s, t) => s + Number(t.amount), 0)
    const pct = Math.min(100, Math.round((spent / b.limit) * 100))
    return { ...b, spent, pct, isOver: pct >= 100, isWarning: pct >= 80 && pct < 100 }
  })
}

export default budgetSlice.reducer
