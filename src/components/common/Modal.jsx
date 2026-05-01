import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { closeModal } from '../../store/slices/uiSlice'

/**
 * Modal — portal-style overlay modal.
 * Closes on backdrop click or Escape key.
 */
export default function Modal({ title, children, onClose, width = 'max-w-md' }) {
  const dispatch = useDispatch()

  const handleClose = () => {
    if (onClose) onClose()
    else dispatch(closeModal())
  }

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      <div className={`card w-full ${width} mx-4 p-6 shadow-2xl animate-slide-up`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-white transition-colors text-lg leading-none"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
