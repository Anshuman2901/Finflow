/**
 * categoryService.js
 * Provides financial categories — loaded dynamically (not hardcoded in UI).
 * In a real app this would hit GET /api/categories.
 */

export const CATEGORIES = [
  { id: 'food',       label: 'Food',       icon: '🍔', color: '#f59e0b', type: 'expense' },
  { id: 'travel',     label: 'Travel',     icon: '✈️',  color: '#3b82f6', type: 'expense' },
  { id: 'health',     label: 'Health',     icon: '💊', color: '#22c55e', type: 'expense' },
  { id: 'bills',      label: 'Bills',      icon: '📄', color: '#ef4444', type: 'expense' },
  { id: 'shopping',   label: 'Shopping',   icon: '🛍️', color: '#8b5cf6', type: 'expense' },
  { id: 'education',  label: 'Education',  icon: '🎓', color: '#f97316', type: 'expense' },
  { id: 'salary',     label: 'Salary',     icon: '💼', color: '#14b8a6', type: 'income'  },
  { id: 'freelance',  label: 'Freelance',  icon: '💻', color: '#6c63ff', type: 'income'  },
  { id: 'investment', label: 'Investment', icon: '📈', color: '#06b6d4', type: 'income'  },
  { id: 'other',      label: 'Other',      icon: '📦', color: '#94a3b8', type: 'both'    },
]

export const categoryService = {
  getAll: ()                   => CATEGORIES,
  getByType: (type)            => CATEGORIES.filter(c => c.type === type || c.type === 'both'),
  getById: (id)                => CATEGORIES.find(c => c.id === id),
  getColor: (label)            => CATEGORIES.find(c => c.label === label)?.color || '#6c63ff',
  getIcon: (label)             => CATEGORIES.find(c => c.label === label)?.icon  || '📦',
  getLabels: ()                => CATEGORIES.map(c => c.label),
  getExpenseLabels: ()         => CATEGORIES.filter(c => c.type !== 'income').map(c => c.label),
  getIncomeLabels: ()          => CATEGORIES.filter(c => c.type !== 'expense').map(c => c.label),
}
