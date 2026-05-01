# 💰 Personal Finance Tracker with Smart Analytics

A modern, full-featured **Personal Finance Management Web Application** built using React.
This project helps users track income, expenses, budgets, and savings goals through an intuitive dashboard with real-time insights and analytics.

---

## 🚀 Live Demo

🔗 [Add your deployed link here (Vercel)](https://finflow-gold-rho.vercel.app/login)

---

## 📌 Features

### 🔐 Authentication

* Login & Signup system
* Protected routes
* Session handling using LocalStorage

### 📊 Dashboard

* Total Income, Expenses & Balance overview
* Interactive charts (Recharts)
* Monthly financial summary
* Category-wise insights

### 💳 Transactions Management

* Add / Edit / Delete transactions (CRUD)
* Categorize income & expenses
* Transaction history with filters

### 🎯 Budget Management

* Set monthly/category budgets
* Track budget usage
* Budget limit alerts

### 🏆 Savings Goals

* Create financial goals
* Track progress with visual progress bars

### 📈 Reports & Analytics

* Income vs Expense comparison
* Category-wise breakdown
* Monthly trends visualization

### 🔍 Search, Filter & Sort

* Search transactions by title
* Filter by category, type, date
* Sort by amount or date

### 🌙 Dark Mode

* Light/Dark theme toggle
* Persistent theme settings

---

## 🌐 API Integration

This project uses a **Hybrid Data Approach**:

* 🗂️ Local Data: JSON Server / LocalStorage (for CRUD operations)
* 🌍 External API: Currency Exchange API for real-time conversion

> 💡 This approach makes the application closer to real-world financial systems.

---

## 🛠️ Tech Stack

| Technology        | Usage              |
| ----------------- | ------------------ |
| React (Vite)      | Frontend framework |
| JavaScript (ES6+) | Core logic         |
| Redux Toolkit     | State management   |
| React Router      | Routing            |
| Tailwind CSS      | Styling            |
| Recharts          | Data visualization |
| Axios / Fetch     | API calls          |

---

## 📂 Project Structure

```bash
src/
  components/
    common/
    layout/
    charts/
    forms/
    cards/
  pages/
    Dashboard/
    Transactions/
    Budgets/
    Goals/
    Reports/
    Login/
    Signup/
  routes/
  store/
    slices/
  services/
  hooks/
  utils/
  constants/
  styles/
```

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git

# Navigate to project folder
cd your-repo-name

# Install dependencies
npm install

# Run the development server
npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🚀 Deployment

You can deploy this project using:

* Vercel
* Netlify

---

## ⚡ Performance Optimization

* Lazy loading using React.lazy
* Pagination for large datasets
* Debounced search input
* Optimized rendering using React hooks

---

## 🛡️ Error Handling

* Form validation
* API error handling
* Loading states
* Empty states

---

## 🎨 UI/UX Highlights

* Responsive design (mobile + desktop)
* Dashboard-first layout
* Clean and modern UI
* Color coding:

  * 🟢 Income
  * 🔴 Expense
* Sidebar navigation
* Smooth user experience

---

## 🌟 Project Highlights

* Hybrid API integration (local + external)
* Real-time financial insights
* Modular and scalable architecture
* Professional dashboard UI
* Advanced filtering and analytics

---

## 🔮 Future Enhancements

* AI-based expense prediction
* Bank API integration
* Multi-user support
* Cloud database integration
* Mobile app version

---

## 👨‍💻 Author

**Your Name**

---

## 📜 License

This project is for educational purposes.
