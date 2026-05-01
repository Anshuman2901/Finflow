import clsx from 'clsx'

/** Labeled form group wrapper */
export function FormGroup({ label, error, children, className = '' }) {
  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          {label}
        </label>
      )}
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

/** Text / number / date input */
export function Input({ className = '', error, ...props }) {
  return (
    <input
      className={clsx(
        'input',
        error && 'border-red-500/60 focus:border-red-500',
        className
      )}
      {...props}
    />
  )
}

/** Select dropdown */
export function Select({ className = '', children, ...props }) {
  return (
    <select className={clsx('select', className)} {...props}>
      {children}
    </select>
  )
}
