import { CATEGORY_COLORS } from '../../constants'
import { EmptyState } from '../../components/common/UI'

/**
 * CategoryInsights — shows a horizontal bar breakdown of spending per category.
 * "Food contributes 42% of total spending" type insight.
 */
export default function CategoryInsights({ data }) {
  if (!data?.length) return <EmptyState icon="📊" title="No expense data yet" desc="Add some transactions to see insights" />

  const total = data.reduce((s, c) => s + c.total, 0)

  return (
    <div className="space-y-3 h-full overflow-y-auto pr-1">
      {data.slice(0, 6).map((cat, i) => {
        const pct   = total > 0 ? Math.round((cat.total / total) * 100) : 0
        const color = CATEGORY_COLORS[cat.name] || '#94a3b8'
        return (
          <div key={cat.name}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400">{cat.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">
                  ₹{cat.total.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-gray-500 w-8 text-right">{pct}%</span>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, background: color }}
              />
            </div>
          </div>
        )
      })}

      {/* Top insight callout */}
      {data[0] && (
        <div className="mt-4 pt-3 border-t border-white/[0.06]">
          <p className="text-xs text-gray-500">
            🔍 <strong className="text-gray-300">{data[0].name}</strong> accounts for{' '}
            <strong className="text-primary-400">
              {Math.round((data[0].total / total) * 100)}%
            </strong>{' '}
            of your total spending.
          </p>
        </div>
      )}
    </div>
  )
}
