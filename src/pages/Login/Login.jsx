import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearAuthError, selectAuthError, selectIsAuthenticated } from '../../store/slices/authSlice'
import { FormGroup, Input } from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

export default function Login() {
  const dispatch        = useDispatch()
  const navigate        = useNavigate()
  const authError       = useSelector(selectAuthError)
  const isAuthenticated = useSelector(selectIsAuthenticated)

  const [form, setForm]   = useState({ email: 'demo@finflow.app', password: 'demo123' })
  const [errors, setErrors] = useState({})

  // Already logged in → go to dashboard
  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated])

  // Show Redux auth error as toast
  useEffect(() => {
    if (authError) { toast.error(authError); dispatch(clearAuthError()) }
  }, [authError])

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.email)    e.email    = 'Email is required'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    dispatch(loginUser({ email: form.email, password: form.password }))
  }

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm animate-slide-up">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-3xl font-bold text-primary-400 mb-1">FinFlow</div>
          <div className="text-sm text-gray-500">Personal Finance Tracker</div>
        </div>

        {/* Card */}
        <div className="card p-8">
          <h2 className="text-lg font-semibold text-white mb-1">Welcome back</h2>
          <p className="text-sm text-gray-500 mb-6">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormGroup label="Email" error={errors.email}>
              <Input
                type="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={set('email')}
                error={errors.email}
              />
            </FormGroup>

            <FormGroup label="Password" error={errors.password}>
              <Input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
                error={errors.password}
              />
            </FormGroup>

            <Button type="submit" className="w-full mt-2" size="lg">
              Sign In
            </Button>
          </form>

          {/* Demo hint */}
          <div className="mt-5 p-3 rounded-xl bg-primary-500/10 border border-primary-500/20">
            <p className="text-xs text-primary-300 text-center">
              🎯 Demo: <span className="font-mono">demo@finflow.app</span> / <span className="font-mono">demo123</span>
            </p>
          </div>

          <p className="text-center text-sm text-gray-500 mt-5">
            New here?{' '}
            <Link to="/signup" className="text-primary-400 hover:text-primary-300 transition-colors font-medium">
              Create account →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
