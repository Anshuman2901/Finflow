import React, { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTheme } from './store/slices/themeSlice'
import ProtectedRoute from './routes/ProtectedRoute'
import AppLayout from './components/layout/AppLayout'
import PageLoader from './components/common/PageLoader'

// Lazy-loaded pages (code splitting for performance)
const Login        = lazy(() => import('./pages/Login/Login'))
const Signup       = lazy(() => import('./pages/Signup/Signup'))
const Dashboard    = lazy(() => import('./pages/Dashboard/Dashboard'))
const Transactions = lazy(() => import('./pages/Transactions/Transactions'))
const Planner      = lazy(() => import('./pages/Planner/Planner'))
const Reports      = lazy(() => import('./pages/Reports/Reports'))
const Settings     = lazy(() => import('./pages/Settings/Settings'))
const NotFound     = lazy(() => import('./pages/NotFound/NotFound'))

export default function App() {
  const theme = useSelector(selectTheme)

  // Apply Tailwind dark/light class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route path="/"       element={<Navigate to="/login" replace />} />
          <Route path="/login"  element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected — wrapped in AppLayout (Sidebar + Topbar) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard"    element={<Dashboard />} />
              <Route path="/reports"      element={<Reports />} />
              <Route path="/planner"      element={<Planner />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/settings"     element={<Settings />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
