import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectBudgetsWithSpend, addBudget, deleteBudget } from '../../store/slices/budgetSlice'
import { ProgressBar, EmptyState } from '../../components/common/UI'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { FormGroup, Input, Select } from '../../components/common/Input'
import { formatCurrency } from '../../utils/helpers'
import { categoryService } from '../../services/categoryService'
import clsx from 'clsx'
import toast from 'react-hot-toast'

export default function Budgets() {
  const dispatch = useDispatch()
  const budgets  = useSelector(selectBudgetsWithSpend)
  const [open, setOpen]     = useState(false)
  const [form, setForm]     = useState({ category: 'Food', limit: '' })
  const [error, setError]   = useState('')

  const expCats = categoryService.getExpenseLabels()

  const handleSave = () => {
    if (!form.limit || Number(form.limit) <= 0) { setError('Enter a valid limit'); return }
    dispatch(addBudget({ category: form.category, limit: Number(form.limit) }))
    toast.success('Budget saved!')
    setOpen(false)
    setForm({ category: 'Food', limit: '' })
    setError('')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Budgets</h1>
          <p className="text-sm text-gray-500 mt-0.5">Set monthly spending limits per category</p>
        </div>
        <Button onClick={() => setOpen(true)}>+ Add Budget</Button>
      </div>

      {!budgets.length ? (
        <EmptyState icon="🎯" title="No budgets set" desc="Create a budget to track your spending limits" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {budgets.map(b => (
            <BudgetCard key={b.id} budget={b} onDelete={() => {
              dispatch(deleteBudget(b.id))
              toast.success('Budget removed')
            }} />
          ))}
        </div>
      )}

      {/* Add Budget Modal */}
      {open && (
        <Modal title="Set Budget" onClose={() => setOpen(false)}>
          <div className="space-y-4">
            <FormGroup label="Category">
              <Select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {expCats.map(c => <option key={c}>{c}</option>)}
              </Select>
            </FormGroup>
            <FormGroup label="Monthly Limit (₹)" error={error}>
              <Input
                type="number" placeholder="e.g. 5000" min="0"
                value={form.limit}
                onChange={e => setForm(f => ({ ...f, limit: e.target.value }))}
                error={error}
              />
            </FormGroup>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Budget</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function BudgetCard({ budget: b, onDelete }) {
  const barColor = b.isOver ? 'bg-red-500' : b.isWarning ? 'bg-amber-500' : 'bg-green-500'

  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{categoryService.getIcon(b.category)}</span>
          <span className="font-semibold text-white text-sm">{b.category}</span>
        </div>
        <div className="flex items-center gap-2">
          {b.isOver && <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">Over budget!</span>}
          {b.isWarning && !b.isOver && <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Near limit</span>}
          {!b.isOver && !b.isWarning && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">On track</span>}
          <button onClick={onDelete} className="text-gray-600 hover:text-red-400 transition-colors text-xs">🗑️</button>
        </div>
      </div>

      <div className="flex justify-between text-xs text-gray-500">
        <span>Spent: <strong className="text-white">{formatCurrency(b.spent)}</strong></span>
        <span>Limit: <strong className="text-white">{formatCurrency(b.limit)}</strong></span>
      </div>

      <ProgressBar pct={b.pct} color={barColor} height="h-2" />

      <div className="flex justify-between text-xs">
        <span className="text-gray-500">{b.pct}% used</span>
        <span className={b.isOver ? 'text-red-400' : 'text-gray-500'}>
          {b.isOver
            ? `${formatCurrency(b.spent - b.limit)} over`
            : `${formatCurrency(b.limit - b.spent)} remaining`}
        </span>
      </div>
    </div>
  )
}
