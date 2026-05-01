/**
 * constants/index.js
 * All app-wide constants — single source of truth.
 */

export const APP_NAME = 'FinFlow'
export const APP_VERSION = '1.0.0'

export const CURRENCY_SYMBOLS = {
  INR: '₹', USD: '$', EUR: '€', GBP: '£',
  JPY: '¥', AED: 'د.إ', SGD: 'S$', CAD: 'C$',
}

export const CURRENCIES = [
  { code: 'INR', label: '₹ Indian Rupee' },
  { code: 'USD', label: '$ US Dollar' },
  { code: 'EUR', label: '€ Euro' },
  { code: 'GBP', label: '£ British Pound' },
  { code: 'JPY', label: '¥ Japanese Yen' },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'high',   label: 'Highest Amount' },
  { value: 'low',    label: 'Lowest Amount' },
]

export const TRANSACTION_TYPES = [
  { value: 'income',  label: 'Income' },
  { value: 'expense', label: 'Expense' },
]

export const GOAL_ICONS = [
  { value: '🛡️', label: 'Emergency Fund' },
  { value: '🏠', label: 'Home' },
  { value: '🚗', label: 'Car' },
  { value: '✈️', label: 'Travel' },
  { value: '💻', label: 'Gadget' },
  { value: '🎓', label: 'Education' },
  { value: '💊', label: 'Health' },
  { value: '💰', label: 'Savings' },
  { value: '💍', label: 'Wedding' },
  { value: '🎮', label: 'Entertainment' },
]

export const CHART_COLORS = [
  '#6c63ff', '#22c55e', '#f59e0b', '#ef4444',
  '#3b82f6', '#14b8a6', '#f97316', '#8b5cf6',
  '#06b6d4', '#94a3b8',
]

export const CATEGORY_COLORS = {
  Food:       '#f59e0b',
  Travel:     '#3b82f6',
  Health:     '#22c55e',
  Bills:      '#ef4444',
  Shopping:   '#8b5cf6',
  Education:  '#f97316',
  Salary:     '#14b8a6',
  Freelance:  '#6c63ff',
  Investment: '#06b6d4',
  Other:      '#94a3b8',
}

export const ITEMS_PER_PAGE = 8
