/**
 * sampleDataService.js
 * Generates realistic demo data for the app.
 */
import { generateId } from '../utils/helpers'

const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

export const SAMPLE_TRANSACTIONS = [
  { id: generateId(), title: 'Monthly Salary',       amount: 55000, type: 'income',  category: 'Salary',     date: daysAgo(1),  note: 'Company payroll',       createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Freelance Project',    amount: 18000, type: 'income',  category: 'Freelance',  date: daysAgo(4),  note: 'React dashboard',       createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Investment Returns',   amount: 4500,  type: 'income',  category: 'Investment', date: daysAgo(10), note: 'Mutual funds',           createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Grocery Shopping',     amount: 3800,  type: 'expense', category: 'Food',       date: daysAgo(2),  note: 'Big Bazaar',            createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Restaurant Dinner',    amount: 2100,  type: 'expense', category: 'Food',       date: daysAgo(5),  note: 'Family outing',         createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Electricity Bill',     amount: 2400,  type: 'expense', category: 'Bills',      date: daysAgo(3),  note: 'Monthly bill',          createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Phone Recharge',       amount: 599,   type: 'expense', category: 'Bills',      date: daysAgo(6),  note: 'Jio prepaid',           createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Uber Rides',           amount: 1800,  type: 'expense', category: 'Travel',     date: daysAgo(7),  note: 'Weekly commute',        createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Flight Tickets',       amount: 9500,  type: 'expense', category: 'Travel',     date: daysAgo(12), note: 'Mumbai trip',           createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Doctor Visit',         amount: 800,   type: 'expense', category: 'Health',     date: daysAgo(8),  note: 'General checkup',       createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Gym Membership',       amount: 1500,  type: 'expense', category: 'Health',     date: daysAgo(15), note: 'Monthly fee',           createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Netflix Subscription', amount: 649,   type: 'expense', category: 'Shopping',   date: daysAgo(9),  note: 'OTT platform',          createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Amazon Order',         amount: 3200,  type: 'expense', category: 'Shopping',   date: daysAgo(11), note: 'Electronics',           createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Udemy Course',         amount: 2999,  type: 'expense', category: 'Education',  date: daysAgo(13), note: 'React + Node course',   createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Books',                amount: 850,   type: 'expense', category: 'Education',  date: daysAgo(20), note: 'Programming books',     createdAt: new Date().toISOString() },
  { id: generateId(), title: 'Bonus',                amount: 10000, type: 'income',  category: 'Salary',     date: daysAgo(20), note: 'Performance bonus',     createdAt: new Date().toISOString() },
]

export const SAMPLE_BUDGETS = [
  { id: generateId(), category: 'Food',      limit: 8000 },
  { id: generateId(), category: 'Travel',    limit: 6000 },
  { id: generateId(), category: 'Bills',     limit: 4000 },
  { id: generateId(), category: 'Shopping',  limit: 3000 },
  { id: generateId(), category: 'Health',    limit: 2500 },
  { id: generateId(), category: 'Education', limit: 5000 },
]

export const SAMPLE_GOALS = [
  { id: generateId(), name: 'Emergency Fund', target: 100000, current: 35000, icon: '🛡️', createdAt: new Date().toISOString() },
  { id: generateId(), name: 'New Laptop',     target: 80000,  current: 22000, icon: '💻', createdAt: new Date().toISOString() },
  { id: generateId(), name: 'Europe Trip',    target: 200000, current: 55000, icon: '✈️',  createdAt: new Date().toISOString() },
  { id: generateId(), name: 'Home Down Pay',  target: 500000, current: 120000,icon: '🏠', createdAt: new Date().toISOString() },
]
