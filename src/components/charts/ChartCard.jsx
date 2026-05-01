/**
 * ChartCard — consistent wrapper for all chart sections.
 * Provides title, optional subtitle, and a fixed-height canvas area.
 */
export default function ChartCard({ title, subtitle, height = 'h-48', children }) {
  return (
    <div className="glass-panel p-5 hover:shadow-neon hover:-translate-y-1 transition-all duration-300">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className={height}>
        {children}
      </div>
    </div>
  )
}
