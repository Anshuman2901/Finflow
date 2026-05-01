import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { selectAllTransactions } from '../../store/slices/transactionSlice'
import { getLastNMonths, sumByMonth, formatCurrency } from '../../utils/helpers'

/**
 * MonthlyReport
 * Auto-generated monthly financial summary table.
 * Viva point: "I added an auto-generated monthly report that
 * summarises income, expenses and net balance per month."
 */
export default function MonthlyReport() {
  const transactions = useSelector(selectAllTransactions)

  const months = useMemo(() => {
    const last6 = getLastNMonths(6)
    return last6.map(m => {
      const income  = sumByMonth(transactions, m.key, 'income')
      const expense = sumByMonth(transactions, m.key, 'expense')
      const net     = income - expense
      const savingsRate = income > 0 ? Math.round((net / income) * 100) : 0
      return { ...m, income, expense, net, savingsRate }
    })
  }, [transactions])

  const hasData = months.some(m => m.income > 0 || m.expense > 0)

  if (!hasData) {
    return (
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Monthly Summary</h3>
        <p className="text-xs text-gray-500 text-center py-6">Add transactions to see monthly summary</p>
      </div>
    )
  }

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Monthly Summary — Last 6 Months</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {['Month', 'Income', 'Expenses', 'Net', 'Savings Rate'].map(h => (
                <th key={h} className="text-left px-3 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {months.map(m => (
              <tr key={m.key} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-3 py-3 font-medium text-white">{m.label}</td>
                <td className="px-3 py-3 text-green-400 font-semibold">{formatCurrency(m.income)}</td>
                <td className="px-3 py-3 text-red-400 font-semibold">{formatCurrency(m.expense)}</td>
                <td className={`px-3 py-3 font-bold ${m.net >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {m.net >= 0 ? '+' : ''}{formatCurrency(m.net)}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-[80px] h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${m.savingsRate > 0 ? 'bg-primary-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(100, Math.abs(m.savingsRate))}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${m.savingsRate > 0 ? 'text-primary-400' : 'text-red-400'}`}>
                      {m.savingsRate}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
