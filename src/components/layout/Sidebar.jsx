import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '../../store/slices/authSlice'
import clsx from 'clsx'

/**
 * Sidebar
 * SOP-required unique UI flow:
 *   Dashboard → Analytics → Planner → Transactions → Settings
 */
const NAV_OVERVIEW = [
  { to: '/dashboard',    icon: '📊', label: 'Dashboard'    },
  { to: '/reports',      icon: '📈', label: 'Analytics'    },
]
const NAV_MANAGE = [
  { to: '/planner',      icon: '🗓️', label: 'Planner'      },
  { to: '/transactions', icon: '💳', label: 'Transactions' },
]
const NAV_OTHER = [
  { to: '/settings',     icon: '⚙️', label: 'Settings'     },
]

export default function Sidebar() {
  const user = useSelector(selectUser)

  return (
    <aside className="w-56 flex-shrink-0 bg-dark-850/30 backdrop-blur-2xl border-r border-white/[0.05] flex flex-col h-full shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.06] flex-shrink-0">
        <div className="text-lg font-bold text-primary-400 tracking-tight">FinFlow</div>
        <div className="text-[11px] text-gray-500 mt-0.5">Personal Finance Tracker</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <NavSection label="Overview"  items={NAV_OVERVIEW} />
        <NavSection label="Manage"    items={NAV_MANAGE}   />
        <NavSection label="More"      items={NAV_OTHER}    />
      </nav>

      {/* User chip */}
      <div className="border-t border-white/[0.06] p-3 flex-shrink-0">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-default">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-white truncate">{user?.name || 'User'}</div>
            <div className="text-[11px] text-gray-500 truncate">{user?.email || ''}</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function NavSection({ label, items }) {
  return (
    <div className="mb-1">
      <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-widest text-gray-600 font-semibold">
        {label}
      </div>
      {items.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            clsx(
              'nav-link',
              isActive && 'active'
            )
          }
        >
          <span className="text-[15px] w-5 text-center leading-none">{icon}</span>
          <span className="text-[13px]">{label}</span>
        </NavLink>
      ))}
    </div>
  )
}
