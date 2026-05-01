import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'finflow_auth'
const USERS_KEY   = 'finflow_users'

// Load persisted user from localStorage
const loadUser = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null }
  catch { return null }
}

const initialState = {
  user: loadUser(),
  isAuthenticated: !!loadUser(),
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * loginUser: validates credentials against localStorage users list
     * + built-in demo account
     */
    loginUser(state, action) {
      const { email, password } = action.payload
      const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
      const DEMO = { name: 'Demo User', email: 'demo@finflow.app', password: 'demo123' }
      const allUsers = [DEMO, ...savedUsers]
      const found = allUsers.find(u => u.email === email && u.password === password)
      if (found) {
        const user = { name: found.name, email: found.email }
        state.user = user
        state.isAuthenticated = true
        state.error = null
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      } else {
        state.error = 'Invalid email or password'
      }
    },

    /**
     * signupUser: saves new user to localStorage users list
     */
    signupUser(state, action) {
      const { name, email, password } = action.payload
      const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
      const exists = savedUsers.find(u => u.email === email)
      if (exists) {
        state.error = 'Email already registered'
        return
      }
      savedUsers.push({ name, email, password })
      localStorage.setItem(USERS_KEY, JSON.stringify(savedUsers))
      const user = { name, email }
      state.user = user
      state.isAuthenticated = true
      state.error = null
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    },

    /**
     * logoutUser: clears session
     */
    logoutUser(state) {
      state.user = null
      state.isAuthenticated = false
      state.error = null
      localStorage.removeItem(STORAGE_KEY)
    },

    clearAuthError(state) {
      state.error = null
    },
  },
})

export const { loginUser, signupUser, logoutUser, clearAuthError } = authSlice.actions

// Selectors
export const selectUser            = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthError       = (state) => state.auth.error

export default authSlice.reducer
