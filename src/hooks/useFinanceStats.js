import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { selectAllTransactions } from '../store/slices/transactionSlice'
import { groupByCategory, getLastNMonths, sumByMonth } from '../utils/helpers'

/**
 * useFinanceStats — computes all derived financial statistics.
 * Separates business logic from UI components.
 */
export function useFinanceStats() {
  const transactions = useSelector(selectAllTransactions)

  const totals = useMemo(() => {
    const income  = transactions.filter(t => t.type === 'income' ).reduce((s, t) => s + Number(t.amount), 0)
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    const balance = income - expense
    const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0
    return { income, expense, balance, savingsRate }
  }, [transactions])

  const categoryData = useMemo(() => groupByCategory(transactions, 'expense'), [transactions])

  const monthlyData = useMemo(() => {
    const months = getLastNMonths(6)
    return months.map(m => ({
      label:   m.label,
      income:  sumByMonth(transactions, m.key, 'income'),
      expense: sumByMonth(transactions, m.key, 'expense'),
    }))
  }, [transactions])

  const trendData = useMemo(() => {
    const months = getLastNMonths(7)
    return months.map(m => ({
      label:   m.label,
      expense: sumByMonth(transactions, m.key, 'expense'),
    }))
  }, [transactions])

  const topCategory = useMemo(() => {
    if (!categoryData.length) return null
    const total = categoryData.reduce((s, c) => s + c.total, 0)
    const top   = categoryData[0]
    return {
      name: top.name,
      total: top.total,
      pct: total > 0 ? Math.round((top.total / total) * 100) : 0,
    }
  }, [categoryData])

  const avgMonthlySpend = useMemo(() => {
    const expense = transactions.filter(t => t.type === 'expense')
    const months  = [...new Set(expense.map(t => t.date?.slice(0, 7)).filter(Boolean))]
    const total   = expense.reduce((s, t) => s + Number(t.amount), 0)
    return months.length ? Math.round(total / months.length) : 0
  }, [transactions])

  return { totals, categoryData, monthlyData, trendData, topCategory, avgMonthlySpend }
}
