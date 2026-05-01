import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { transactionService } from '../../services/transactionService'
import { generateId } from '../../utils/helpers'

const STORAGE_KEY = 'finflow_transactions'

const loadFromStorage = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') }
  catch { return [] }
}
const saveToStorage = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data))

/**
 * Async thunk — loads transactions from mock service
 * (simulates real API call via transactionService)
 */
export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async () => {
    const data = await transactionService.getAll()
    return data
  }
)

const initialState = {
  items: loadFromStorage(),
  loading: false,
  error: null,
  // Search/filter state
  searchQuery: '',
  filterType: '',
  filterCategory: '',
  sortBy: 'newest',
  currentPage: 1,
  itemsPerPage: 8,
}

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction(state, action) {
      const tx = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      state.items.unshift(tx)
      saveToStorage(state.items)
    },

    updateTransaction(state, action) {
      const { id, data } = action.payload
      const idx = state.items.findIndex(t => t.id === id)
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...data }
        saveToStorage(state.items)
      }
    },

    deleteTransaction(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
      saveToStorage(state.items)
    },

    setSearchQuery(state, action) {
      state.searchQuery = action.payload
      state.currentPage = 1
    },
    setFilterType(state, action) {
      state.filterType = action.payload
      state.currentPage = 1
    },
    setFilterCategory(state, action) {
      state.filterCategory = action.payload
      state.currentPage = 1
    },
    setSortBy(state, action) {
      state.sortBy = action.payload
      state.currentPage = 1
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload
    },

    loadSampleData(state, action) {
      state.items = [...action.payload, ...state.items]
      saveToStorage(state.items)
    },

    clearAllTransactions(state) {
      state.items = []
      saveToStorage([])
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending,   (state) => { state.loading = true })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false
        // Merge remote data only if local is empty
        if (state.items.length === 0) state.items = action.payload
      })
      .addCase(fetchTransactions.rejected,  (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const {
  addTransaction, updateTransaction, deleteTransaction,
  setSearchQuery, setFilterType, setFilterCategory,
  setSortBy, setCurrentPage, loadSampleData, clearAllTransactions,
} = transactionSlice.actions

// ─── Selectors ──────────────────────────────────────────────
export const selectAllTransactions  = (s) => s.transactions.items
export const selectTransactionState = (s) => s.transactions

/** Memoised filtered + sorted list */
export const selectFilteredTransactions = (state) => {
  const { items, searchQuery, filterType, filterCategory, sortBy } = state.transactions
  let list = [...items]

  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    list = list.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.note || '').toLowerCase().includes(q)
    )
  }
  if (filterType)     list = list.filter(t => t.type === filterType)
  if (filterCategory) list = list.filter(t => t.category === filterCategory)

  switch (sortBy) {
    case 'oldest': list.sort((a, b) => new Date(a.date) - new Date(b.date)); break
    case 'newest': list.sort((a, b) => new Date(b.date) - new Date(a.date)); break
    case 'high':   list.sort((a, b) => b.amount - a.amount); break
    case 'low':    list.sort((a, b) => a.amount - b.amount); break
    default: break
  }
  return list
}

export const selectTotals = (state) => {
  const items = state.transactions.items
  const income  = items.filter(t => t.type === 'income' ).reduce((s, t) => s + Number(t.amount), 0)
  const expense = items.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  return { income, expense, balance: income - expense }
}

export default transactionSlice.reducer
