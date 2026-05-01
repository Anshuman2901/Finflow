import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme, selectTheme } from '../../store/slices/themeSlice'
import { logoutUser } from '../../store/slices/authSlice'
import { selectAllTransactions } from '../../store/slices/transactionSlice'
import toast from 'react-hot-toast'
import { useMemo } from 'react'
import { formatCurrency } from '../../utils/helpers'

const PAGE_TITLES = {
  '/dashboard':    'Dashboard',
  '/reports':      'Analytics',
  '/planner':      'Planner',
  '/transactions': 'Transactions',
  '/settings':     'Settings',
}

export default function Topbar() {
  const dispatch     = useDispatch()
  const navigate     = useNavigate()
  const location     = useLocation()
  const theme        = useSelector(selectTheme)
  const transactions = useSelector(selectAllTransactions)
  const isDark       = theme === 'dark'

  const title = PAGE_TITLES[location.pathname] || 'FinFlow'

  // Quick balance computed in topbar (memoised — no re-render unless transactions change)
  const quickBalance = useMemo(() => {
    const inc = transactions.filter(t => t.type === 'income' ).reduce((s, t) => s + Number(t.amount), 0)
    const exp = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    return inc - exp
  }, [transactions])

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
    toast.success('Logged out successfully')
  }

  return (
    <header className="h-16 flex-shrink-0 bg-dark-850/20 backdrop-blur-2xl border-b border-white/[0.05] flex items-center justify-between px-6 gap-4 z-10 sticky top-0 shadow-[0_4px_24px_rgba(0,0,0,0.1)]">
      {/* Left: page title */}
      <h1 className="text-[15px] font-semibold text-white min-w-0 truncate">{title}</h1>

      {/* Center: quick balance pill */}
      <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
        <span className="text-xs text-gray-500">Balance</span>
        <span className={`text-xs font-bold ${quickBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {quickBalance >= 0 ? '+' : ''}{formatCurrency(quickBalance)}
        </span>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white border border-white/10 hover:border-primary-500/50 px-3 py-1.5 rounded-lg transition-all"
        >
          <span>{isDark ? '☀️' : '🌙'}</span>
          <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
        </button>
        <button
          onClick={handleLogout}
          className="text-xs text-gray-400 hover:text-red-400 border border-white/10 hover:border-red-500/40 px-3 py-1.5 rounded-lg transition-all"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
