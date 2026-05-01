import { useSelector } from 'react-redux'
import { selectUser } from '../../store/slices/authSlice'
import { useFinanceStats } from '../../hooks/useFinanceStats'
import { StatCard } from '../../components/common/UI'
import ChartCard from '../../components/charts/ChartCard'
import IncomeExpenseChart from '../../components/charts/IncomeExpenseChart'
import ExpensePieChart from '../../components/charts/ExpensePieChart'
import SpendingTrendChart from '../../components/charts/SpendingTrendChart'
import CategoryInsights from './CategoryInsights'
import RecentTransactions from './RecentTransactions'
import { formatCurrency, getGreeting } from '../../utils/helpers'
import { selectBudgetsWithSpend } from '../../store/slices/budgetSlice'

export default function Dashboard() {
  const user    = useSelector(selectUser)
  const { totals, categoryData, monthlyData, trendData, topCategory } = useFinanceStats()
  const budgets = useSelector(selectBudgetsWithSpend)

  // Alert: budgets over 80%
  const alertBudgets = budgets.filter(b => b.isOver || b.isWarning)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Greeting */}
      <div className="animate-slide-up" style={{ animationFillMode: 'both' }}>
        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-400">
          {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-sm text-gray-500 mt-1 font-medium">
          Here's your financial overview for this month.
        </p>
      </div>

      {/* Budget alerts */}
      {alertBudgets.length > 0 && (
        <div className="space-y-2">
          {alertBudgets.map(b => (
            <div
              key={b.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm border backdrop-blur-md shadow-lg animate-pulse-slow ${
                b.isOver
                  ? 'bg-red-500/10 border-red-500/30 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
              }`}
            >
              <span>{b.isOver ? '🚨' : '⚠️'}</span>
              <span>
                <strong>{b.category}</strong> budget is{' '}
                {b.isOver
                  ? `over limit! (₹${b.spent.toLocaleString('en-IN')} / ₹${b.limit.toLocaleString('en-IN')})`
                  : `at ${b.pct}% — nearing your ₹${b.limit.toLocaleString('en-IN')} limit`}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
        <StatCard
          label="Total Income"
          value={formatCurrency(totals.income)}
          sub="↑ All time"
          subColor="text-green-500"
          icon="💰"
          borderColor="border-green-500"
        />
        <StatCard
          label="Total Expenses"
          value={formatCurrency(totals.expense)}
          sub="↓ All time"
          subColor="text-red-400"
          icon="💸"
          borderColor="border-red-500"
        />
        <StatCard
          label="Net Balance"
          value={formatCurrency(totals.balance)}
          sub={totals.balance >= 0 ? '↑ Positive' : '↓ Negative'}
          subColor={totals.balance >= 0 ? 'text-green-500' : 'text-red-400'}
          icon="🏦"
          borderColor={totals.balance >= 0 ? 'border-primary-500' : 'border-red-500'}
        />
        <StatCard
          label="Savings Rate"
          value={`${totals.savingsRate}%`}
          sub={topCategory ? `Top spend: ${topCategory.name}` : 'Of income saved'}
          subColor="text-primary-400"
          icon="📊"
          borderColor="border-primary-500"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
        <ChartCard title="Income vs Expenses" subtitle="Last 6 months comparison">
          <IncomeExpenseChart data={monthlyData} />
        </ChartCard>
        <ChartCard title="Expense Breakdown" subtitle="By category (all time)">
          <ExpensePieChart data={categoryData} />
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
        <ChartCard title="Spending Trend" subtitle="Last 7 months">
          <SpendingTrendChart data={trendData} />
        </ChartCard>
        <ChartCard title="Category Insights" subtitle="Where your money goes">
          <CategoryInsights data={categoryData} />
        </ChartCard>
      </div>

      {/* Recent Transactions */}
      <div className="animate-slide-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
        <RecentTransactions />
      </div>
    </div>
  )
}
