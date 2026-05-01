import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  selectFilteredTransactions, selectTransactionState,
  deleteTransaction, setSearchQuery, setFilterType,
  setFilterCategory, setSortBy, setCurrentPage,
} from '../../store/slices/transactionSlice'
import { openModal } from '../../store/slices/uiSlice'
import { selectModalOpen } from '../../store/slices/uiSlice'
import Button from '../../components/common/Button'
import CategoryBadge from '../../components/common/CategoryBadge'
import { EmptyState } from '../../components/common/UI'
import TransactionModal from './TransactionModal'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { categoryService } from '../../services/categoryService'
import { SORT_OPTIONS, ITEMS_PER_PAGE } from '../../constants'
import toast from 'react-hot-toast'

export default function Transactions() {
  const dispatch  = useDispatch()
  const modal     = useSelector(selectModalOpen)
  const filtered  = useSelector(selectFilteredTransactions)
  const { searchQuery, filterType, filterCategory, sortBy, currentPage } = useSelector(selectTransactionState)

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch(deleteTransaction(id))
      toast.success('Transaction deleted')
    }
  }

  const categories = categoryService.getLabels()

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Transactions</h1>
          <p className="text-sm text-gray-500 mt-0.5">{filtered.length} record{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        <Button onClick={() => dispatch(openModal({ name: 'addTransaction' }))}>
          + Add Transaction
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-4 flex flex-wrap gap-3">
        {/* Debounced search */}
        <input
          className="input flex-1 min-w-[180px]"
          placeholder="🔍  Search transactions…"
          value={searchQuery}
          onChange={e => dispatch(setSearchQuery(e.target.value))}
        />
        <select className="select w-36" value={filterType} onChange={e => dispatch(setFilterType(e.target.value))}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="select w-40" value={filterCategory} onChange={e => dispatch(setFilterCategory(e.target.value))}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="select w-44" value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))}>
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-hidden">
        {!paginated.length ? (
          <EmptyState icon="💳" title="No transactions found" desc="Try adjusting your filters or add a new transaction" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['Date', 'Title', 'Category', 'Type', 'Amount', 'Note', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {paginated.map(t => (
                  <tr key={t.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-4 py-3.5 text-xs text-gray-400 whitespace-nowrap">{formatDate(t.date)}</td>
                    <td className="px-4 py-3.5 text-sm font-medium text-white max-w-[140px] truncate">{t.title}</td>
                    <td className="px-4 py-3.5"><CategoryBadge category={t.category} /></td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                        t.type === 'income'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-red-500/10 text-red-400'
                      }`}>
                        {t.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td className={`px-4 py-3.5 text-sm font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-gray-500 max-w-[120px] truncate">{t.note || '—'}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => dispatch(openModal({ name: 'editTransaction', item: t }))}
                          className="text-xs text-gray-400 hover:text-primary-400 border border-white/10 hover:border-primary-500/40 px-2.5 py-1 rounded-lg transition-all"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="text-xs text-gray-400 hover:text-red-400 border border-white/10 hover:border-red-500/40 px-2.5 py-1 rounded-lg transition-all"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-white/[0.06]">
            <button
              disabled={currentPage === 1}
              onClick={() => dispatch(setCurrentPage(currentPage - 1))}
              className="px-3 py-1.5 text-xs rounded-lg border border-white/10 text-gray-400 hover:border-primary-500/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => dispatch(setCurrentPage(p))}
                className={`w-8 h-8 text-xs rounded-lg border transition-all ${
                  p === currentPage
                    ? 'bg-primary-500 border-primary-500 text-white font-semibold'
                    : 'border-white/10 text-gray-400 hover:border-primary-500/40 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => dispatch(setCurrentPage(currentPage + 1))}
              className="px-3 py-1.5 text-xs rounded-lg border border-white/10 text-gray-400 hover:border-primary-500/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Transaction Modal */}
      {(modal === 'addTransaction' || modal === 'editTransaction') && <TransactionModal />}
    </div>
  )
}
