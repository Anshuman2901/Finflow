import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { signupUser, clearAuthError, selectAuthError, selectIsAuthenticated } from '../../store/slices/authSlice'
import { FormGroup, Input } from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

export default function Signup() {
  const dispatch        = useDispatch()
  const navigate        = useNavigate()
  const authError       = useSelector(selectAuthError)
  const isAuthenticated = useSelector(selectIsAuthenticated)

  const [form, setForm]     = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated])

  useEffect(() => {
    if (authError) { toast.error(authError); dispatch(clearAuthError()) }
  }, [authError])

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())       e.name     = 'Name is required'
    if (!form.email)             e.email    = 'Email is required'
    if (form.password.length < 6) e.password = 'Min 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    dispatch(signupUser({ name: form.name, email: form.email, password: form.password }))
    toast.success('Account created! Welcome 🎉')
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
          <h2 className="text-lg font-semibold text-white mb-1">Create account</h2>
          <p className="text-sm text-gray-500 mb-6">Start tracking your finances today</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormGroup label="Full Name" error={errors.name}>
              <Input
                placeholder="Your Name"
                value={form.name}
                onChange={set('name')}
                error={errors.name}
              />
            </FormGroup>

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
                placeholder="Min 6 characters"
                value={form.password}
                onChange={set('password')}
                error={errors.password}
              />
            </FormGroup>

            <FormGroup label="Confirm Password" error={errors.confirm}>
              <Input
                type="password"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={set('confirm')}
                error={errors.confirm}
              />
            </FormGroup>

            <Button type="submit" className="w-full mt-2" size="lg">
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 transition-colors font-medium">
              Sign in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
