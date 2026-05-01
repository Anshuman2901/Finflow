import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectGoals, addGoal, deleteGoal, addToGoalAmount } from '../../store/slices/goalSlice'
import { ProgressBar, EmptyState } from '../../components/common/UI'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { FormGroup, Input, Select } from '../../components/common/Input'
import { formatCurrency } from '../../utils/helpers'
import { GOAL_ICONS } from '../../constants'
import toast from 'react-hot-toast'

export default function Goals() {
  const dispatch = useDispatch()
  const goals    = useSelector(selectGoals)
  const [open, setOpen]       = useState(false)
  const [addOpen, setAddOpen] = useState(null)  // goalId being topped up
  const [addAmt, setAddAmt]   = useState('')
  const [form, setForm]       = useState({ name: '', target: '', current: '0', icon: '💰' })
  const [errors, setErrors]   = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim())             e.name   = 'Name is required'
    if (!form.target || Number(form.target) <= 0) e.target = 'Enter a valid target'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSave = () => {
    if (!validate()) return
    dispatch(addGoal({ name: form.name, target: Number(form.target), current: Number(form.current) || 0, icon: form.icon }))
    toast.success('Goal created! 🏆')
    setOpen(false)
    setForm({ name: '', target: '', current: '0', icon: '💰' })
    setErrors({})
  }

  const handleAddAmount = () => {
    const amt = Number(addAmt)
    if (!amt || amt <= 0) { toast.error('Enter a valid amount'); return }
    dispatch(addToGoalAmount({ id: addOpen, amount: amt }))
    toast.success('Progress updated!')
    setAddOpen(null)
    setAddAmt('')
  }

  const ICON_COLORS = ['bg-primary-500/15', 'bg-green-500/15', 'bg-blue-500/15', 'bg-amber-500/15', 'bg-red-500/15', 'bg-teal-500/15']

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Savings Goals</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track progress towards your financial targets</p>
        </div>
        <Button onClick={() => setOpen(true)}>+ New Goal</Button>
      </div>

      {!goals.length ? (
        <EmptyState icon="🏆" title="No goals yet" desc="Create a savings goal to start tracking your progress" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((g, i) => {
            const pct   = Math.min(100, Math.round((g.current / g.target) * 100))
            const color = pct >= 100 ? 'bg-green-500' : pct >= 50 ? 'bg-primary-500' : 'bg-amber-500'
            const textColor = pct >= 100 ? 'text-green-400' : pct >= 50 ? 'text-primary-400' : 'text-amber-400'
            return (
              <div key={g.id} className="card p-5 space-y-4">
                {/* Icon + name */}
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl ${ICON_COLORS[i % ICON_COLORS.length]}`}>
                    {g.icon}
                  </div>
                  <button
                    onClick={() => { dispatch(deleteGoal(g.id)); toast.success('Goal removed') }}
                    className="text-gray-600 hover:text-red-400 transition-colors text-sm"
                  >🗑️</button>
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{g.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {formatCurrency(g.current)} saved of {formatCurrency(g.target)}
                  </div>
                </div>

                {/* Progress */}
                <div className="space-y-1.5">
                  <div className={`text-2xl font-bold ${textColor}`}>{pct}%</div>
                  <ProgressBar pct={pct} color={color} height="h-2.5" />
                  <div className="text-xs text-gray-500">
                    {pct >= 100 ? '🎉 Goal achieved!' : `${formatCurrency(g.target - g.current)} remaining`}
                  </div>
                </div>

                {pct < 100 && (
                  <Button size="sm" variant="secondary" className="w-full" onClick={() => { setAddOpen(g.id); setAddAmt('') }}>
                    + Add Progress
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Create Goal Modal */}
      {open && (
        <Modal title="New Savings Goal" onClose={() => setOpen(false)}>
          <div className="space-y-4">
            <FormGroup label="Goal Name" error={errors.name}>
              <Input placeholder="e.g. Emergency Fund" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} error={errors.name} />
            </FormGroup>
            <div className="grid grid-cols-2 gap-3">
              <FormGroup label="Target (₹)" error={errors.target}>
                <Input type="number" placeholder="100000" value={form.target} onChange={e => setForm(f => ({ ...f, target: e.target.value }))} error={errors.target} />
              </FormGroup>
              <FormGroup label="Already Saved (₹)">
                <Input type="number" placeholder="0" value={form.current} onChange={e => setForm(f => ({ ...f, current: e.target.value }))} />
              </FormGroup>
            </div>
            <FormGroup label="Icon">
              <Select value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}>
                {GOAL_ICONS.map(i => <option key={i.value} value={i.value}>{i.value} {i.label}</option>)}
              </Select>
            </FormGroup>
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Create Goal</Button>
          </div>
        </Modal>
      )}

      {/* Add Progress Modal */}
      {addOpen && (
        <Modal title="Add Progress" onClose={() => setAddOpen(null)}>
          <FormGroup label="Amount to Add (₹)">
            <Input type="number" placeholder="e.g. 5000" value={addAmt} onChange={e => setAddAmt(e.target.value)} />
          </FormGroup>
          <div className="flex gap-3 justify-end mt-6">
            <Button variant="secondary" onClick={() => setAddOpen(null)}>Cancel</Button>
            <Button onClick={handleAddAmount}>Add Amount</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
