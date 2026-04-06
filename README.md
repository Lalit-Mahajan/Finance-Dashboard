# 💰 Finance Dashboard UI

## 📌 Project Overview

This project is a simple and interactive **Finance Dashboard** built to help users track their financial activities such as income, expenses, and spending patterns.
It focuses on clean UI, component structure, and frontend state management.

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Bootstrap + Custom CSS
* **State Management:** React Context API
* **Charts:** Recharts
* **Icons:** Bootstrap Icons

---

## ⚙️ Features

### 📊 Dashboard

* Displays **Total Balance, Income, and Expenses**
* **Line Chart** → Balance trend over time
* **Pie Chart** → Spending breakdown by category

---

### 📋 Transactions Page

* List of all transactions:

  * Date
  * Amount
  * Category
  * Type (Income/Expense)
* Features:

  * 🔍 Search filter
  * Role-based action (Admin can edit)

---

### 📈 Insights Page

* Shows key insights:

  * Highest spending category
  * Basic financial observations

---

### 🔐 Role-Based UI

* **Viewer:** Can only view data
* **Admin:** Can edit transactions
* Role can be switched using dropdown

---

### 🌙 Dark Mode

* Toggle between Light and Dark theme
* UI adapts dynamically

---

## 🧠 State Management

* Managed using **React Context API**
* Handles:

  * Transactions data
  * User role
  * Theme (Dark/Light)

---

## 📦 How to Run Project

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## 📁 Project Structure (Simplified)

* `components/` → Reusable UI components
* `pages/` → Dashboard, Transactions, Insights
* `context/` → Global state (AppContext)
* `data/` → Mock transaction data

---

## 🎯 Key Highlights

* Clean and responsive UI
* Component-based architecture
* Interactive charts
* Role-based behavior
* Dark mode support

---

## 🚀 Conclusion

This project demonstrates my ability to design and build a structured frontend application with modern tools, clean UI, and interactive features.
