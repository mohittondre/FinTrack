# 💸 BudgetFlow — Personal Expense Tracker

> A modern React based expense tracking web app to manage daily spending, monitor budget, and visualize financial habits.

---

## 🚀 Live Demo

(Deploy link here — Vercel/Netlify)

---

## 📌 Features

### 🧾 Expense Management

* Add, edit and delete expenses
* Categorize spending (Food, Travel, Bills, Shopping, etc.)
* Track payment methods (Cash, UPI, Card)
* Notes support

### 📊 Analytics Dashboard

* Category-wise spending (Pie Chart)
* Weekly spending (Bar Chart)
* Monthly trend (Line Chart)

### 🎯 Budget Tracking

* Set monthly budget
* Track remaining balance
* Progress indicator for spending

### 🔎 Smart Filters

* Filter by date
* Filter by category
* Search transactions
* View spending history

### 🌙 UI Features

* Dark / Light mode
* Responsive design (mobile friendly)

### 💾 Storage

* Persistent data using LocalStorage
* No login required

---

## 🛠️ Tech Stack

**Frontend**

* React.js
* Context API + Reducer (State Management)
* Tailwind CSS / CSS
* Recharts (Charts & Analytics)

**Optional Backend (Future Scope)**

* Node.js
* Express.js
* MongoDB

---

## 📂 Folder Structure

```
src/
 ├── components/
 │   ├── ExpenseForm.jsx
 │   ├── ExpenseList.jsx
 │   ├── ExpenseItem.jsx
 │   ├── Filters.jsx
 │   ├── BudgetCard.jsx
 │   └── charts/
 │       ├── PieChart.jsx
 │       ├── BarChart.jsx
 │       └── LineChart.jsx
 │
 ├── context/
 │   └── ExpenseContext.jsx
 │
 ├── pages/
 │   ├── Dashboard.jsx
 │   ├── Analytics.jsx
 │   └── History.jsx
 │
 ├── utils/
 │   └── calculations.js
 │
 └── App.jsx
```

---

## ⚙️ Installation & Setup

```bash
# Clone repository
git clone https://github.com/yourusername/budgetflow.git

# Move into project
cd budgetflow

# Install dependencies
npm install

# Run project
npm start
```

App runs on:

```
http://localhost:3000
```

---

## 📈 Future Improvements

* Backend authentication
* Cloud database storage
* Recurring expenses
* Export to CSV/PDF
* Multi-wallet support
* Notifications for budget limit

---

## 🧠 What I Learned

* Managing global state using Context API + Reducer
* Building reusable components
* Data visualization using charts
* Local storage persistence
* UI/UX design for real world application

---

## 👨‍💻 Author

**Mohit Tondre**
MERN Stack Developer

LinkedIn: (add link)
Portfolio: (add link)

---

## ⭐ If you like this project

Give it a star on GitHub!
