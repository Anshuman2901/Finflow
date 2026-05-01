import { useFinanceStats } from '../../hooks/useFinanceStats'
import { useSelector } from 'react-redux'
import { selectBudgetsWithSpend } from '../../store/slices/budgetSlice'
import { StatCard } from '../../components/common/UI'
import ChartCard from '../../components/charts/ChartCard'
import IncomeExpenseChart from '../../components/charts/IncomeExpenseChart'
import SpendingTrendChart from '../../components/charts/SpendingTrendChart'
import MonthlyReport from '../../components/charts/MonthlyReport'
import CategoryInsights from '../Dashboard/CategoryInsights'
import { formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS, CHART_COLORS } from '../../constants'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function Reports() {
  const { totals, categoryData, monthlyData, trendData, topCategory, avgMonthlySpend } = useFinanceStats()
  const budgets      = useSelector(selectBudgetsWithSpend)
  const okBudgets    = budgets.filter(b => !b.isOver).length
  const totalBudgets = budgets.length

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">Deep insights into your financial patterns</p>
      </div>

      {/* Insight stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Avg Monthly Spend"  value={formatCurrency(avgMonthlySpend)} sub="All time average"    icon="📅" />
        <StatCard label="Top Expense"        value={topCategory?.name || '—'}        sub={topCategory ? `${topCategory.pct}% of spending` : 'No data'} icon="🔥" />
        <StatCard label="Budget Adherence"   value={totalBudgets ? `${okBudgets}/${totalBudgets}` : '—'} sub="Within limits" subColor="text-green-500" icon="✅" />
        <StatCard label="Savings Rate"       value={`${totals.savingsRate}%`}        sub="Of income saved"     subColor={totals.savingsRate > 0 ? 'text-green-400' : 'text-red-400'} icon="💰" />
      </div>

      {/* Main charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Income vs Expenses" subtitle="Month by month comparison" height="h-52">
          <IncomeExpenseChart data={monthlyData} />
        </ChartCard>
        <ChartCard title="Spending Trend" subtitle="7-month expense history" height="h-52">
          <SpendingTrendChart data={trendData} />
        </ChartCard>
      </div>

      {/* Category breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Category Breakdown" subtitle="Total expenses per category" height="h-60">
          {categoryData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `₹${v >= 1000 ? (v/1000)+'k' : v}`} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} width={72} />
                <Tooltip
                  formatter={v => [`₹${Number(v).toLocaleString('en-IN')}`, 'Spent']}
                  contentStyle={{ background: '#1e2130', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }}
                />
                <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                  {categoryData.map((c, i) => (
                    <Cell key={c.name} fill={CATEGORY_COLORS[c.name] || CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">No expense data yet</div>
          )}
        </ChartCard>

        <ChartCard title="Category Insights" subtitle="Where your money goes" height="h-60">
          <CategoryInsights data={categoryData} />
        </ChartCard>
      </div>

      {/* Monthly summary table */}
      <MonthlyReport />

      {/* Budget summary */}
      {budgets.length > 0 && (
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Budget Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['Category', 'Limit', 'Spent', 'Remaining', 'Usage %', 'Status'].map(h => (
                    <th key={h} className="text-left px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {budgets.map(b => (
                  <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-3 py-3 text-sm font-medium text-white">{b.category}</td>
                    <td className="px-3 py-3 text-sm text-gray-400">{formatCurrency(b.limit)}</td>
                    <td className="px-3 py-3 text-sm text-red-400 font-medium">{formatCurrency(b.spent)}</td>
                    <td className="px-3 py-3 text-sm text-green-400 font-medium">{formatCurrency(Math.max(0, b.limit - b.spent))}</td>
                    <td className="px-3 py-3 text-sm text-gray-400">{b.pct}%</td>
                    <td className="px-3 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        b.isOver ? 'bg-red-500/10 text-red-400' : b.isWarning ? 'bg-amber-500/10 text-amber-400' : 'bg-green-500/10 text-green-400'
                      }`}>
                        {b.isOver ? '🔴 Over' : b.isWarning ? '🟡 Warning' : '🟢 OK'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
