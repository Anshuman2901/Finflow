import { CATEGORY_COLORS } from '../../constants'
import { categoryService } from '../../services/categoryService'

/**
 * CategoryBadge — colored pill showing a category name + icon.
 * Color is pulled from constants, icon from categoryService.
 */
export default function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#94a3b8'
  const icon  = categoryService.getIcon(category)

  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{
        backgroundColor: color + '20',
        color: color,
      }}
    >
      <span>{icon}</span>
      {category}
    </span>
  )
}
