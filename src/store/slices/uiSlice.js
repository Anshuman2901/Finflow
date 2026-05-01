import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    modalOpen: null,      // 'addTransaction' | 'editTransaction' | 'addBudget' | 'addGoal' | null
    editingItem: null,    // item being edited
    sidebarOpen: true,
  },
  reducers: {
    openModal(state, action) {
      state.modalOpen  = action.payload.name
      state.editingItem = action.payload.item || null
    },
    closeModal(state) {
      state.modalOpen   = null
      state.editingItem = null
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen
    },
  },
})

export const { openModal, closeModal, toggleSidebar } = uiSlice.actions

export const selectModalOpen   = (s) => s.ui.modalOpen
export const selectEditingItem = (s) => s.ui.editingItem
export const selectSidebarOpen = (s) => s.ui.sidebarOpen

export default uiSlice.reducer
