import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme, selectTheme } from '../../store/slices/themeSlice'
import { clearAllTransactions, loadSampleData, selectAllTransactions } from '../../store/slices/transactionSlice'
import { clearAllBudgets, loadSampleBudgets } from '../../store/slices/budgetSlice'
import { clearAllGoals, loadSampleGoals } from '../../store/slices/goalSlice'
import { selectUser } from '../../store/slices/authSlice'
import { useCurrency } from '../../hooks/useCurrency'
import { CURRENCIES } from '../../constants'
import { SAMPLE_TRANSACTIONS, SAMPLE_BUDGETS, SAMPLE_GOALS } from '../../services/sampleDataService'
import { exportToCSV } from '../../utils/helpers'
import { APP_NAME, APP_VERSION } from '../../constants'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function Settings() {
  const dispatch     = useDispatch()
  const user         = useSelector(selectUser)
  const theme        = useSelector(selectTheme)
  const transactions = useSelector(selectAllTransactions)
  const [currency, setCurrency] = useState('INR')
  const { rates, isLive, loading } = useCurrency('INR')

  const DISPLAY_PAIRS = [
    { code: 'USD', label: 'US Dollar' },
    { code: 'EUR', label: 'Euro' },
    { code: 'GBP', label: 'British Pound' },
    { code: 'JPY', label: 'Japanese Yen' },
    { code: 'AED', label: 'UAE Dirham' },
    { code: 'SGD', label: 'Singapore Dollar' },
  ]

  const handleLoadSample = () => {
    dispatch(loadSampleData(SAMPLE_TRANSACTIONS))
    dispatch(loadSampleBudgets(SAMPLE_BUDGETS))
    dispatch(loadSampleGoals(SAMPLE_GOALS))
    toast.success('Sample data loaded! 🎉')
  }

  const handleClearAll = () => {
    if (!window.confirm('This will clear ALL transactions, budgets and goals. Continue?')) return
    dispatch(clearAllTransactions())
    dispatch(clearAllBudgets())
    dispatch(clearAllGoals())
    toast.success('All data cleared')
  }

  const handleExport = () => {
    if (!transactions.length) { toast.error('No transactions to export'); return }
    exportToCSV(
      transactions.map(t => ({ Date: t.date, Title: t.title, Category: t.category, Type: t.type, Amount: t.amount, Note: t.note || '' })),
      'finflow_transactions.csv'
    )
    toast.success('Exported successfully!')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Preferences and data management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Preferences */}
        <div className="card p-5 space-y-1">
          <h3 className="text-sm font-semibold text-white mb-4">Preferences</h3>
          <SettingRow label="Dark Mode" desc="Toggle app theme">
            <button
              onClick={() => dispatch(toggleTheme())}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${theme === 'dark' ? 'bg-primary-500' : 'bg-white/10'}`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${theme === 'dark' ? 'left-5' : 'left-0.5'}`} />
            </button>
          </SettingRow>
          <SettingRow label="App Version" desc="Current release">
            <span className="text-xs text-gray-500 font-mono">{APP_VERSION}</span>
          </SettingRow>
          <SettingRow label="Author" desc="Logged in as">
            <span className="text-sm text-gray-400">{user?.name}</span>
          </SettingRow>
          <SettingRow label="Architecture" desc="Data strategy">
            <span className="text-xs text-primary-400 font-medium">Hybrid</span>
          </SettingRow>
        </div>

        {/* Live Exchange Rates — External API */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-semibold text-white">Live Exchange Rates</h3>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${isLive ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'}`}>
              {loading ? 'Loading…' : isLive ? '🟢 Live' : '🟡 Fallback'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Base: 1 INR → other currencies</p>

          <div className="space-y-2">
            {DISPLAY_PAIRS.map(({ code, label }) => (
              <div key={code} className="flex items-center justify-between py-2.5 border-b border-white/[0.05] last:border-0">
                <div>
                  <div className="text-sm font-medium text-white">{code}</div>
                  <div className="text-xs text-gray-500">{label}</div>
                </div>
                <div className="text-sm font-mono text-primary-400">
                  {loading ? '…' : rates[code] ? rates[code].toFixed(4) : '—'}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-600 mt-4 italic">
            Hybrid architecture: CRUD via localStorage + live rates via external API.
          </p>
        </div>

        {/* Data Management */}
        <div className="card p-5 space-y-1">
          <h3 className="text-sm font-semibold text-white mb-4">Data Management</h3>
          <SettingRow label="Load Sample Data" desc="Populate with demo transactions">
            <button onClick={handleLoadSample} className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-gray-300 hover:border-primary-500/40 hover:text-white transition-all">
              Load Demo
            </button>
          </SettingRow>
          <SettingRow label="Export CSV" desc="Download all transactions">
            <button onClick={handleExport} className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-gray-300 hover:border-primary-500/40 hover:text-white transition-all">
              Export
            </button>
          </SettingRow>
          <SettingRow label="Clear All Data" desc="Remove all records permanently">
            <button onClick={handleClearAll} className="text-xs px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all">
              Clear
            </button>
          </SettingRow>
        </div>

        {/* About */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">About {APP_NAME}</h3>
          <div className="space-y-3 text-sm">
            {[
              ['Project', 'Personal Finance Tracker'],
              ['Framework', 'React 18 + Vite'],
              ['State', 'Redux Toolkit'],
              ['Charts', 'Recharts'],
              ['Styling', 'Tailwind CSS'],
              ['Routing', 'React Router v6'],
              ['Data', 'LocalStorage + External API'],
              ['Architecture', 'Hybrid (CRUD + REST)'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center py-2 border-b border-white/[0.05] last:border-0">
                <span className="text-gray-500">{k}</span>
                <span className="text-gray-300 text-xs font-mono">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SettingRow({ label, desc, children }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
      <div>
        <div className="text-sm text-white">{label}</div>
        <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
      </div>
      <div className="flex-shrink-0 ml-4">{children}</div>
    </div>
  )
}
