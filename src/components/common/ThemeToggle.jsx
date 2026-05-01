import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme, selectTheme } from '../../store/slices/themeSlice'

/**
 * ThemeToggle — standalone dark/light mode toggle button.
 * Can be placed anywhere in the app.
 */
export default function ThemeToggle() {
  const dispatch = useDispatch()
  const theme    = useSelector(selectTheme)
  const isDark   = theme === 'dark'

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex items-center gap-2 text-xs text-gray-400 hover:text-white border border-white/10 hover:border-primary-500/50 px-3 py-1.5 rounded-lg transition-all"
    >
      <span>{isDark ? '☀️' : '🌙'}</span>
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}
