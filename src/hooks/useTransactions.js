import { useDispatch, useSelector } from 'react-redux'
import { useCallback } from 'react'
import {
  addTransaction, updateTransaction, deleteTransaction,
  loadSampleData, clearAllTransactions,
  selectAllTransactions, selectTransactionState,
} from '../store/slices/transactionSlice'
import { transactionService } from '../services/transactionService'
import { generateId } from '../utils/helpers'
import toast from 'react-hot-toast'

/**
 * useTransactions
 * Encapsulates all transaction CRUD logic.
 * Components call these handlers — never Redux directly.
 *
 * Viva point: "I separated data-layer logic into custom hooks,
 * so components stay clean and focused on rendering."
 */
export function useTransactions() {
  const dispatch     = useDispatch()
  const transactions = useSelector(selectAllTransactions)
  const txState      = useSelector(selectTransactionState)

  /** Add a new transaction via service → then dispatch to Redux */
  const create = useCallback(async (formData) => {
    const tx = { ...formData, id: generateId(), createdAt: new Date().toISOString() }
    await transactionService.create(tx)
    dispatch(addTransaction(tx))
  }, [dispatch])

  /** Update existing transaction */
  const update = useCallback(async (id, formData) => {
    await transactionService.update(id, formData)
    dispatch(updateTransaction({ id, data: formData }))
  }, [dispatch])

  /** Delete transaction with confirmation */
  const remove = useCallback(async (id) => {
    await transactionService.remove(id)
    dispatch(deleteTransaction(id))
  }, [dispatch])

  /** Load bulk sample data */
  const loadSample = useCallback(async (samples) => {
    await transactionService.saveAll(samples)
    dispatch(loadSampleData(samples))
  }, [dispatch])

  /** Clear all */
  const clearAll = useCallback(async () => {
    await transactionService.saveAll([])
    dispatch(clearAllTransactions())
  }, [dispatch])

  return {
    transactions,
    loading: txState.loading,
    create,
    update,
    remove,
    loadSample,
    clearAll,
  }
}
