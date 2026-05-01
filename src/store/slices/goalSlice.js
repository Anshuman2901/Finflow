import { createSlice } from '@reduxjs/toolkit'
import { generateId } from '../../utils/helpers'

const STORAGE_KEY = 'finflow_goals'

const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] } }
const save = (d) => localStorage.setItem(STORAGE_KEY, JSON.stringify(d))

const goalSlice = createSlice({
  name: 'goals',
  initialState: { items: load() },
  reducers: {
    addGoal(state, action) {
      state.items.push({ ...action.payload, id: generateId(), createdAt: new Date().toISOString() })
      save(state.items)
    },
    updateGoal(state, action) {
      const { id, data } = action.payload
      const idx = state.items.findIndex(g => g.id === id)
      if (idx !== -1) { state.items[idx] = { ...state.items[idx], ...data }; save(state.items) }
    },
    addToGoalAmount(state, action) {
      const { id, amount } = action.payload
      const g = state.items.find(g => g.id === id)
      if (g) {
        g.current = Math.min(g.target, g.current + amount)
        save(state.items)
      }
    },
    deleteGoal(state, action) {
      state.items = state.items.filter(g => g.id !== action.payload)
      save(state.items)
    },
    clearAllGoals(state) {
      state.items = []
      save([])
    },
    loadSampleGoals(state, action) {
      state.items = action.payload
      save(action.payload)
    },
  },
})

export const {
  addGoal, updateGoal, addToGoalAmount, deleteGoal, clearAllGoals, loadSampleGoals,
} = goalSlice.actions

export const selectGoals = (s) => s.goals.items

export default goalSlice.reducer
