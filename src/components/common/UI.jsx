import clsx from 'clsx'

/** ─── StatCard ─────────────────────────────────────────── */
export function StatCard({ label, value, sub, subColor = '', icon, borderColor = '' }) {
  return (
    <div className={clsx('glass-panel p-5 flex flex-col gap-1 hover:shadow-neon hover:-translate-y-1 transition-all duration-300', borderColor && `border-l-[3px] ${borderColor}`)}>
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-gray-500">{label}</span>
        {icon && <span className="text-xl opacity-30">{icon}</span>}
      </div>
      <div className="text-2xl font-bold text-white mt-1">{value}</div>
      {sub && <div className={clsx('text-xs mt-0.5', subColor || 'text-gray-500')}>{sub}</div>}
    </div>
  )
}

/** ─── ProgressBar ───────────────────────────────────────── */
export function ProgressBar({ pct, color = 'bg-primary-500', height = 'h-2' }) {
  const clamped = Math.min(100, Math.max(0, pct))
  return (
    <div className={clsx('w-full rounded-full bg-white/5 overflow-hidden', height)}>
      <div
        className={clsx('h-full rounded-full transition-all duration-500', color)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}

/** ─── EmptyState ────────────────────────────────────────── */
export function EmptyState({ icon = '📭', title = 'Nothing here', desc = '' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-4xl mb-3 opacity-30">{icon}</div>
      <div className="text-sm font-medium text-gray-400">{title}</div>
      {desc && <div className="text-xs text-gray-600 mt-1">{desc}</div>}
    </div>
  )
}

/** ─── PageLoader ────────────────────────────────────────── */
export default function PageLoader() {
  return (
    <div className="flex items-center justify-center h-screen bg-transparent">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <div className="text-sm text-gray-500">Loading FinFlow…</div>
      </div>
    </div>
  )
}

/** ─── Badge ─────────────────────────────────────────────── */
export function Badge({ children, color = 'bg-primary-500/15 text-primary-400' }) {
  return (
    <span className={clsx('badge', color)}>{children}</span>
  )
}

/** ─── SectionHeader ─────────────────────────────────────── */
export function SectionHeader({ title, desc, action }) {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {desc && <p className="text-xs text-gray-500 mt-0.5">{desc}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
