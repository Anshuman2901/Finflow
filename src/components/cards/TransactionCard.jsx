import CategoryBadge from './CategoryBadge'
import { formatCurrency, formatDate } from '../../utils/helpers'

/**
 * TransactionCard
 * Card-style transaction display — used for mobile/compact views.
 * The table view in Transactions.jsx is for desktop.
 */
export default function TransactionCard({ transaction: t, onEdit, onDelete }) {
  return (
    <div className="card p-4 flex items-center justify-between group hover:border-white/10 transition-colors">
      {/* Left: icon + info */}
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-base font-semibold flex-shrink-0 ${
            t.type === 'income'
              ? 'bg-green-500/10 text-green-400'
              : 'bg-red-500/10 text-red-400'
          }`}
        >
          {t.type === 'income' ? '↑' : '↓'}
        </div>

        <div className="min-w-0">
          <div className="text-sm font-semibold text-white truncate">{t.title}</div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-500">{formatDate(t.date)}</span>
            <CategoryBadge category={t.category} />
          </div>
          {t.note && (
            <div className="text-xs text-gray-600 mt-0.5 truncate">{t.note}</div>
          )}
        </div>
      </div>

      {/* Right: amount + actions */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-4">
        <span
          className={`text-sm font-bold ${
            t.type === 'income' ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
        </span>

        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={() => onEdit(t)}
              className="text-xs text-gray-500 hover:text-primary-400 border border-white/10 px-2 py-0.5 rounded-lg transition-all"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(t.id)}
              className="text-xs text-gray-500 hover:text-red-400 border border-white/10 px-2 py-0.5 rounded-lg transition-all"
            >
              Del
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
