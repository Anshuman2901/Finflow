/**
 * FilterBar.jsx
 * Reusable filter + search bar used on the Transactions page.
 * Accepts config arrays so it can be reused across different pages.
 */
export default function FilterBar({ children, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {children}
    </div>
  )
}

/** Individual search input inside FilterBar */
export function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <input
      type="text"
      className="input flex-1 min-w-[180px]"
      placeholder={`🔍  ${placeholder}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

/** Dropdown filter inside FilterBar */
export function FilterSelect({ value, onChange, options = [], placeholder }) {
  return (
    <select
      className="select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value ?? opt} value={opt.value ?? opt}>
          {opt.label ?? opt}
        </option>
      ))}
    </select>
  )
}
