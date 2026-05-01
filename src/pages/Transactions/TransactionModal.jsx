import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTransaction, updateTransaction } from '../../store/slices/transactionSlice'
import { closeModal } from '../../store/slices/uiSlice'
import { selectEditingItem } from '../../store/slices/uiSlice'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import { FormGroup, Input, Select } from '../../components/common/Input'
import { categoryService } from '../../services/categoryService'
import toast from 'react-hot-toast'

const today = () => new Date().toISOString().split('T')[0]

const INITIAL = { title: '', amount: '', type: 'expense', category: 'Food', date: today(), note: '' }

export default function TransactionModal() {
  const dispatch    = useDispatch()
  const editingItem = useSelector(selectEditingItem)
  const isEdit      = !!editingItem

  const [form, setForm]   = useState(isEdit ? { ...editingItem } : INITIAL)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingItem) setForm({ ...editingItem })
  }, [editingItem])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.title.trim())              e.title  = 'Title is required'
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    if (!form.date)                      e.date   = 'Date is required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = () => {
    if (!validate()) return
    const data = { ...form, amount: Number(form.amount) }
    if (isEdit) {
      dispatch(updateTransaction({ id: editingItem.id, data }))
      toast.success('Transaction updated!')
    } else {
      dispatch(addTransaction(data))
      toast.success('Transaction added!')
    }
    dispatch(closeModal())
  }

  const categories = categoryService.getLabels()

  return (
    <Modal title={isEdit ? 'Edit Transaction' : 'Add Transaction'}>
      <div className="space-y-4">
        <FormGroup label="Title" error={errors.title}>
          <Input placeholder="e.g. Monthly Salary" value={form.title} onChange={set('title')} error={errors.title} />
        </FormGroup>

        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="Amount (₹)" error={errors.amount}>
            <Input type="number" placeholder="0.00" min="0" value={form.amount} onChange={set('amount')} error={errors.amount} />
          </FormGroup>
          <FormGroup label="Type">
            <Select value={form.type} onChange={set('type')}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
          </FormGroup>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="Category">
            <Select value={form.category} onChange={set('category')}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </Select>
          </FormGroup>
          <FormGroup label="Date" error={errors.date}>
            <Input type="date" value={form.date} onChange={set('date')} error={errors.date} />
          </FormGroup>
        </div>

        <FormGroup label="Note (optional)">
          <Input placeholder="Any details…" value={form.note} onChange={set('note')} />
        </FormGroup>
      </div>

      <div className="flex gap-3 justify-end mt-6">
        <Button variant="secondary" onClick={() => dispatch(closeModal())}>Cancel</Button>
        <Button onClick={handleSubmit}>{isEdit ? 'Update' : 'Save Transaction'}</Button>
      </div>
    </Modal>
  )
}
