import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectBudgetsWithSpend, addBudget, deleteBudget } from '../../store/slices/budgetSlice'
import { selectGoals, addGoal, deleteGoal, addToGoalAmount } from '../../store/slices/goalSlice'
import { ProgressBar, EmptyState, SectionHeader } from '../../components/common/UI'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { FormGroup, Input, Select } from '../../components/common/Input'
import { formatCurrency } from '../../utils/helpers'
import { categoryService } from '../../services/categoryService'
import { GOAL_ICONS } from '../../constants'
import toast from 'react-hot-toast'

/**
 * Planner Page
 * SOP unique flow requirement: Dashboard → Analytics → Planner → Transactions → Settings
 * Combines Budgets + Goals in one "planning" view — makes the app feel like a real finance tool.
 */
export default function Planner() {
  const dispatch  = useDispatch()
  const budgets   = useSelector(selectBudgetsWithSpend)
  const goals     = useSelector(selectGoals)

  const [tab, setTab] = useState('budgets') // 'budgets' | 'goals'

  // Budget modal state
  const [budgetModal, setBudgetModal] = useState(false)
  const [budgetForm,  setBudgetForm]  = useState({ category: 'Food', limit: '' })
  const [budgetErr,   setBudgetErr]   = useState('')

  // Goal modal state
  const [goalModal,  setGoalModal]  = useState(false)
  const [addModal,   setAddModal]   = useState(null)   // goal id for "Add Progress"
  const [addAmt,     setAddAmt]     = useState('')
  const [goalForm,   setGoalForm]   = useState({ name: '', target: '', current: '0', icon: '💰' })
  const [goalErrors, setGoalErrors] = useState({})

  const expCats    = categoryService.getExpenseLabels()
  const ICON_COLS  = ['bg-primary-500/15','bg-green-500/15','bg-blue-500/15','bg-amber-500/15','bg-red-500/10','bg-teal-500/15']

  // ── Budget handlers ──────────────────────────────────────
  const saveBudget = () => {
    if (!budgetForm.limit || Number(budgetForm.limit) <= 0) { setBudgetErr('Enter a valid limit'); return }
    dispatch(addBudget({ category: budgetForm.category, limit: Number(budgetForm.limit) }))
    toast.success('Budget saved!')
    setBudgetModal(false)
    setBudgetForm({ category: 'Food', limit: '' })
    setBudgetErr('')
  }

  // ── Goal handlers ────────────────────────────────────────
  const saveGoal = () => {
    const e = {}
    if (!goalForm.name.trim())              e.name   = 'Name is required'
    if (!goalForm.target || Number(goalForm.target) <= 0) e.target = 'Enter a valid target'
    setGoalErrors(e)
    if (Object.keys(e).length) return
    dispatch(addGoal({ name: goalForm.name, target: Number(goalForm.target), current: Number(goalForm.current) || 0, icon: goalForm.icon }))
    toast.success('Goal created! 🏆')
    setGoalModal(false)
    setGoalForm({ name: '', target: '', current: '0', icon: '💰' })
    setGoalErrors({})
  }

  const handleAddProgress = () => {
    const amt = Number(addAmt)
    if (!amt || amt <= 0) { toast.error('Enter a valid amount'); return }
    dispatch(addToGoalAmount({ id: addModal, amount: amt }))
    toast.success('Progress updated! 🚀')
    setAddModal(null)
    setAddAmt('')
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Planner</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your budgets and savings goals</p>
        </div>
        <Button onClick={() => tab === 'budgets' ? setBudgetModal(true) : setGoalModal(true)}>
          + {tab === 'budgets' ? 'Add Budget' : 'New Goal'}
        </Button>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MiniStat label="Budgets Set"    value={budgets.length}                       color="text-primary-400" />
        <MiniStat label="Over Budget"    value={budgets.filter(b => b.isOver).length}  color="text-red-400"     />
        <MiniStat label="Goals Active"   value={goals.length}                          color="text-amber-400"   />
        <MiniStat label="Goals Achieved" value={goals.filter(g => g.current >= g.target).length} color="text-green-400" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-dark-900 rounded-xl w-fit border border-white/[0.06]">
        {['budgets', 'goals'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 text-sm font-medium rounded-lg transition-all capitalize ${
              tab === t
                ? 'bg-primary-500 text-white shadow-lg'
                : 'text-gray-500 hover:text-white'
            }`}
          >
            {t === 'budgets' ? '🎯 Budgets' : '🏆 Goals'}
          </button>
        ))}
      </div>

      {/* ── BUDGETS TAB ────────────────────────────────── */}
      {tab === 'budgets' && (
        <div>
          {!budgets.length ? (
            <EmptyState icon="🎯" title="No budgets yet" desc="Set a monthly limit to keep spending in check" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {budgets.map(b => (
                <BudgetCard key={b.id} b={b} onDelete={() => { dispatch(deleteBudget(b.id)); toast.success('Removed') }} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── GOALS TAB ──────────────────────────────────── */}
      {tab === 'goals' && (
        <div>
          {!goals.length ? (
            <EmptyState icon="🏆" title="No goals yet" desc="Create a savings goal to track your progress" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {goals.map((g, i) => {
                const pct  = Math.min(100, Math.round((g.current / g.target) * 100))
                const col  = pct >= 100 ? 'bg-green-500' : pct >= 60 ? 'bg-primary-500' : 'bg-amber-500'
                const tcol = pct >= 100 ? 'text-green-400' : pct >= 60 ? 'text-primary-400' : 'text-amber-400'
                return (
                  <div key={g.id} className="card p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl ${ICON_COLS[i % ICON_COLS.length]}`}>
                        {g.icon}
                      </div>
                      <button onClick={() => { dispatch(deleteGoal(g.id)); toast.success('Goal removed') }} className="text-gray-600 hover:text-red-400 transition-colors">🗑️</button>
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{g.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{formatCurrency(g.current)} saved of {formatCurrency(g.target)}</div>
                    </div>
                    <div className="space-y-1.5">
                      <div className={`text-2xl font-bold ${tcol}`}>{pct}%</div>
                      <ProgressBar pct={pct} color={col} height="h-2.5" />
                      <div className="text-xs text-gray-500">
                        {pct >= 100 ? '🎉 Goal achieved!' : `${formatCurrency(g.target - g.current)} remaining`}
                      </div>
                    </div>
                    {pct < 100 && (
                      <Button size="sm" variant="secondary" className="w-full" onClick={() => { setAddModal(g.id); setAddAmt('') }}>
                        + Add Progress
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ── MODALS ─────────────────────────────────────── */}

      {/* Budget Modal */}
      {budgetModal && (
        <Modal title="Set Monthly Budget" onClose={() => setBudgetModal(false)}>
          <div className="space-y-4">
            <FormGroup label="Category">
              <Select value={budgetForm.category} onChange={e => setBudgetForm(f => ({ ...f, category: e.target.value }))}>
                {expCats.map(c => <option key={c}>{c}</option>)}
              </Select>
            </FormGroup>
            <FormGroup label="Monthly Limit (₹)" error={budgetErr}>
              <Input type="number" placeholder="e.g. 5000" min="0" value={budgetForm.limit}
                onChange={e => setBudgetForm(f => ({ ...f, limit: e.target.value }))} error={budgetErr} />
            </FormGroup>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setBudgetModal(false)}>Cancel</Button>
            <Button onClick={saveBudget}>Save Budget</Button>
          </div>
        </Modal>
      )}

      {/* Goal Modal */}
      {goalModal && (
        <Modal title="New Savings Goal" onClose={() => setGoalModal(false)}>
          <div className="space-y-4">
            <FormGroup label="Goal Name" error={goalErrors.name}>
              <Input placeholder="e.g. Emergency Fund" value={goalForm.name}
                onChange={e => setGoalForm(f => ({ ...f, name: e.target.value }))} error={goalErrors.name} />
            </FormGroup>
            <div className="grid grid-cols-2 gap-3">
              <FormGroup label="Target (₹)" error={goalErrors.target}>
                <Input type="number" placeholder="100000" value={goalForm.target}
                  onChange={e => setGoalForm(f => ({ ...f, target: e.target.value }))} error={goalErrors.target} />
              </FormGroup>
              <FormGroup label="Already Saved (₹)">
                <Input type="number" placeholder="0" value={goalForm.current}
                  onChange={e => setGoalForm(f => ({ ...f, current: e.target.value }))} />
              </FormGroup>
            </div>
            <FormGroup label="Icon">
              <Select value={goalForm.icon} onChange={e => setGoalForm(f => ({ ...f, icon: e.target.value }))}>
                {GOAL_ICONS.map(i => <option key={i.value} value={i.value}>{i.value} {i.label}</option>)}
              </Select>
            </FormGroup>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setGoalModal(false)}>Cancel</Button>
            <Button onClick={saveGoal}>Create Goal</Button>
          </div>
        </Modal>
      )}

      {/* Add Progress Modal */}
      {addModal && (
        <Modal title="Add to Goal" onClose={() => setAddModal(null)}>
          <FormGroup label="Amount to Add (₹)">
            <Input type="number" placeholder="e.g. 5000" value={addAmt} onChange={e => setAddAmt(e.target.value)} />
          </FormGroup>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setAddModal(null)}>Cancel</Button>
            <Button onClick={handleAddProgress}>Add Amount</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function BudgetCard({ b, onDelete }) {
  const barCol = b.isOver ? 'bg-red-500' : b.isWarning ? 'bg-amber-500' : 'bg-green-500'
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{categoryService.getIcon(b.category)}</span>
          <span className="font-semibold text-white text-sm">{b.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge b={b} />
          <button onClick={onDelete} className="text-gray-600 hover:text-red-400 transition-colors text-sm">🗑️</button>
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>Spent: <strong className="text-white">{formatCurrency(b.spent)}</strong></span>
        <span>Limit: <strong className="text-white">{formatCurrency(b.limit)}</strong></span>
      </div>
      <ProgressBar pct={b.pct} color={barCol} height="h-2" />
      <div className="flex justify-between text-xs">
        <span className="text-gray-500">{b.pct}% used</span>
        <span className={b.isOver ? 'text-red-400 font-medium' : 'text-gray-500'}>
          {b.isOver ? `${formatCurrency(b.spent - b.limit)} over` : `${formatCurrency(b.limit - b.spent)} left`}
        </span>
      </div>
    </div>
  )
}

function StatusBadge({ b }) {
  if (b.isOver)    return <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">Over!</span>
  if (b.isWarning) return <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">⚠️ Near</span>
  return <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">✓ OK</span>
}

function MiniStat({ label, value, color }) {
  return (
    <div className="card px-4 py-3">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  )
}
