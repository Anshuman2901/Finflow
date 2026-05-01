# FinFlow — Personal Finance Tracker
### Final Semester Capstone Project

A production-grade Personal Finance Management System built with React, Redux Toolkit, Tailwind CSS, and Recharts.

---

## 🚀 Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Framework    | React 18 + Vite                     |
| State Mgmt   | Redux Toolkit (6 slices)            |
| Routing      | React Router v6 (protected routes)  |
| Styling      | Tailwind CSS (dark/light mode)      |
| Charts       | Recharts                            |
| HTTP Client  | Axios                               |
| Mock Backend | JSON Server (db.json)               |
| External API | ExchangeRate API (live FX rates)    |
| Persistence  | LocalStorage (fallback)             |
| Toasts       | react-hot-toast                     |

---

## 📁 Complete Folder Structure

```
finflow/
├── db.json                       ← JSON Server mock database
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx                   ← Routes + lazy loading
    ├── main.jsx                  ← Provider + ErrorBoundary
    ├── constants/index.js        ← App-wide constants
    ├── styles/index.css          ← Tailwind + custom classes
    ├── utils/helpers.js          ← Pure utility functions
    ├── hooks/
    │   ├── useCurrency.js        ← Live exchange rates (external API)
    │   ├── useDebounce.js        ← Input debounce
    │   ├── useFinanceStats.js    ← Derived financial stats
    │   ├── useLocalStorage.js    ← Synced localStorage state
    │   ├── usePagination.js      ← Pagination logic
    │   └── useTransactions.js    ← Transaction CRUD with service layer
    ├── services/
    │   ├── categoryService.js    ← Dynamic categories
    │   ├── currencyService.js    ← External currency API
    │   ├── transactionService.js ← JSON Server + localStorage fallback
    │   ├── budgetService.js      ← JSON Server + localStorage fallback
    │   ├── goalService.js        ← JSON Server + localStorage fallback
    │   └── sampleDataService.js  ← Demo data generator
    ├── store/
    │   ├── index.js              ← Redux store
    │   └── slices/
    │       ├── authSlice.js
    │       ├── transactionSlice.js
    │       ├── budgetSlice.js
    │       ├── goalSlice.js
    │       ├── themeSlice.js
    │       └── uiSlice.js
    ├── routes/
    │   └── ProtectedRoute.jsx
    ├── components/
    │   ├── cards/
    │   │   └── TransactionCard.jsx
    │   ├── charts/
    │   │   ├── ChartCard.jsx
    │   │   ├── ExpensePieChart.jsx
    │   │   ├── IncomeExpenseChart.jsx
    │   │   ├── MonthlyReport.jsx
    │   │   └── SpendingTrendChart.jsx
    │   ├── common/
    │   │   ├── Button.jsx
    │   │   ├── CategoryBadge.jsx
    │   │   ├── ErrorBoundary.jsx
    │   │   ├── FilterBar.jsx
    │   │   ├── Input.jsx
    │   │   ├── Modal.jsx
    │   │   ├── PageLoader.jsx
    │   │   ├── ThemeToggle.jsx
    │   │   └── UI.jsx
    │   └── layout/
    │       ├── AppLayout.jsx
    │       ├── Sidebar.jsx
    │       └── Topbar.jsx
    └── pages/
        ├── Dashboard/
        │   ├── Dashboard.jsx
        │   ├── CategoryInsights.jsx
        │   └── RecentTransactions.jsx
        ├── Login/Login.jsx
        ├── Signup/Signup.jsx
        ├── Transactions/
        │   ├── Transactions.jsx
        │   └── TransactionModal.jsx
        ├── Planner/Planner.jsx   ← Budgets + Goals combined
        ├── Reports/Reports.jsx
        ├── Settings/Settings.jsx
        └── NotFound/NotFound.jsx
```

---

## ⚡ Setup & Run

### Install dependencies
```bash
npm install
```

### Option A — App only (localStorage mode)
```bash
npm run dev
# → http://localhost:5173
```

### Option B — Full stack with JSON Server (recommended)
```bash
# Terminal 1 — start mock API
npm run server
# → http://localhost:3001

# Terminal 2 — start React app
npm run dev
# → http://localhost:5173
```

### Option C — Both in one command
```bash
npm run dev:full
```

---

## 🔑 Demo Login

```
Email:    demo@finflow.app
Password: demo123
```

> After login → go to **Settings → Load Sample Data** to populate with demo data.

---

## 🌐 JSON Server API Endpoints

When running `npm run server`:

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | /transactions         | Get all transactions  |
| POST   | /transactions         | Create transaction    |
| PUT    | /transactions/:id     | Update transaction    |
| DELETE | /transactions/:id     | Delete transaction    |
| GET    | /budgets              | Get all budgets       |
| POST   | /budgets              | Create budget         |
| DELETE | /budgets/:id          | Delete budget         |
| GET    | /goals                | Get all goals         |
| POST   | /goals                | Create goal           |
| PATCH  | /goals/:id            | Update goal progress  |
| DELETE | /goals/:id            | Delete goal           |

---

## 🏗️ Architecture Highlights

### Hybrid Data Approach
> *"I used a hybrid data approach — CRUD operations via JSON Server (local mock backend),
> with automatic fallback to localStorage if the server is offline.
> Live exchange rates come from an external public currency API."*

```
UI Component
    ↓
Redux Slice (addTransaction, etc.)
    ↓
Service Layer (transactionService.js)
    ↓
JSON Server ←→ localStorage fallback
    +
ExchangeRate API (external)
```

### Service Layer Pattern
All data operations go through `src/services/` files — never directly from components.
This means swapping JSON Server for Firebase or Supabase only requires changing the service file.

### Redux Toolkit Slices (6 total)
- `authSlice` — login/signup/logout, localStorage session
- `transactionSlice` — CRUD, filters, search, pagination state
- `budgetSlice` — category budgets, computed spend via cross-slice selector
- `goalSlice` — savings goals, progress tracking
- `themeSlice` — dark/light mode with persistence
- `uiSlice` — modal open/close state, sidebar

### Custom Hooks (6 total)
- `useFinanceStats` — all computed stats (totals, charts, insights)
- `useCurrency` — live FX rates from external API
- `useDebounce` — 200ms delay on search inputs
- `useTransactions` — CRUD operations with service layer
- `usePagination` — page-based list navigation
- `useLocalStorage` — synced localStorage state

### Performance
- All pages **lazy loaded** with `React.lazy()` + `Suspense`
- `useMemo` for computed totals and chart data
- `useCallback` for stable handler references
- Debounced search (200ms) in Transactions
- Pagination (8 per page)
- `ErrorBoundary` for runtime crash recovery

---

## 🌟 Features

| Feature | Status |
|---------|--------|
| Login / Signup (mock auth) | ✅ |
| Protected Routes | ✅ |
| Dashboard with 4 stat cards | ✅ |
| Budget alert banners | ✅ |
| Income vs Expense bar chart | ✅ |
| Category breakdown donut chart | ✅ |
| Spending trend area chart | ✅ |
| Category insights % breakdown | ✅ |
| Recent transactions list | ✅ |
| Full transaction CRUD | ✅ |
| Debounced search | ✅ |
| Filter by type + category | ✅ |
| Sort (newest/oldest/amount) | ✅ |
| Pagination (8 per page) | ✅ |
| Budget management + progress bars | ✅ |
| Budget alerts (80% / 100%) | ✅ |
| Savings goals + progress | ✅ |
| Add progress to goals | ✅ |
| Planner (budgets + goals combined) | ✅ |
| Analytics page + charts | ✅ |
| Monthly financial summary table | ✅ |
| Category horizontal bar chart | ✅ |
| Budget performance table | ✅ |
| Dark / Light mode toggle | ✅ |
| Live exchange rates (external API) | ✅ |
| Export transactions to CSV | ✅ |
| Load sample data | ✅ |
| Clear all data | ✅ |
| JSON Server mock backend | ✅ |
| localStorage fallback | ✅ |
| Error Boundary | ✅ |
| 404 Not Found page | ✅ |
| Responsive layout | ✅ |

---

## 🎤 Viva Q&A

**Q: What is the architecture of this project?**
A: "Three-tier: UI components → Redux slices → Service layer. Services talk to JSON Server or localStorage. External exchange rates come from a public API. This hybrid approach is the key design decision."

**Q: Why Redux Toolkit instead of useState?**
A: "Finance data is shared across pages — dashboard reads transactions, budgets cross-reference transactions for spend calculations. Centralised state prevents prop drilling and makes the app scalable."

**Q: What is the hybrid API approach?**
A: "CRUD operations (transactions, budgets, goals) use JSON Server as a local REST API, automatically falling back to localStorage if the server is offline. Live currency conversion uses an external ExchangeRate API."

**Q: How did you implement performance optimisation?**
A: "Lazy loading for all 7 pages, useMemo for computed financial stats, useCallback for stable handlers, debounced search input, and pagination for large transaction lists."

**Q: How does authentication work?**
A: "Mock auth using localStorage. User credentials are stored (hashed in production), session persisted as JSON. ProtectedRoute redirects unauthenticated users to /login using React Router."

**Q: What happens if the JSON Server is not running?**
A: "All service files have a 2-second timeout race. If JSON Server doesn't respond, they silently fall back to localStorage. The app is fully functional in both modes."

---

## 🚢 Deployment

### Vercel (recommended)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Drag /dist folder to Netlify dashboard
# Add redirect rule: /* → /index.html (200)
```

### GitHub Pages
```bash
# vite.config.js → add base: '/finflow/'
npm run build
npx gh-pages -d dist
```

---

## 👤 Project Info

- **Project**: Personal Finance Tracker (Capstone)
- **Stack**: React 18 · Redux Toolkit · Tailwind CSS · Recharts · Vite
- **Architecture**: Hybrid (JSON Server + External API + localStorage fallback)
- **Version**: 1.0.0
#   F i n f l o w 
 
 
