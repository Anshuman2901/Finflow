import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../store/slices/authSlice'

/**
 * ProtectedRoute
 * If user is NOT authenticated → redirect to /login.
 * If authenticated → render child routes via <Outlet />.
 */
export default function ProtectedRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}
