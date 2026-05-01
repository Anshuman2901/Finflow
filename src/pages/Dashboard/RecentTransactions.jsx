import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { selectAllTransactions } from '../../store/slices/transactionSlice'
import CategoryBadge from '../../components/common/CategoryBadge'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function RecentTransactions() {
  const all    = useSelector(selectAllTransactions)
  const recent = [...all].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

  return (
    <div className="glass-panel p-5 hover:shadow-neon hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
        <Link to="/transactions" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
          View all →
        </Link>
      </div>

      {!recent.length ? (
        <p className="text-xs text-gray-500 text-center py-6">No transactions yet. Add your first one!</p>
      ) : (
        <div className="space-y-0 divide-y divide-white/[0.04]">
          {recent.map(t => (
            <div key={t.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 ${
                  t.type === 'income' ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}>
                  {t.type === 'income' ? '↑' : '↓'}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{t.title}</div>
                  <div className="text-xs text-gray-500">{formatDate(t.date)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                <CategoryBadge category={t.category} />
                <span className={`text-sm font-semibold ${
                  t.type === 'income' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
