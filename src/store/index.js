import { configureStore } from '@reduxjs/toolkit'
import authReducer        from './slices/authSlice'
import transactionReducer from './slices/transactionSlice'
import budgetReducer      from './slices/budgetSlice'
import goalReducer        from './slices/goalSlice'
import themeReducer       from './slices/themeSlice'
import uiReducer          from './slices/uiSlice'

/**
 * Central Redux store — all state lives here.
 * Persisted to localStorage via each slice's own logic.
 */
export const store = configureStore({
  reducer: {
    auth:        authReducer,
    transactions: transactionReducer,
    budgets:     budgetReducer,
    goals:       goalReducer,
    theme:       themeReducer,
    ui:          uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})
