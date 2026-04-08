export const CATEGORIES = [
  { name: "Food & Dining",    icon: "🍔", color: "#E24B4A" },
  { name: "Transport",        icon: "🚗", color: "#378ADD" },
  { name: "Shopping",         icon: "🛍️", color: "#D4537E" },
  { name: "Entertainment",    icon: "🎬", color: "#7F77DD" },
  { name: "Health",           icon: "💊", color: "#1D9E75" },
  { name: "Bills & Utilities",icon: "💡", color: "#EF9F27" },
  { name: "Education",        icon: "📚", color: "#5DCAA5" },
  { name: "Other",            icon: "📦", color: "#888780" },
];

export const MONTHS = [
  "Jan","Feb","Mar","Apr","May",
  "Jun","Jul","Aug","Sep","Oct","Nov","Dec"
];

export const SAMPLE_EXPENSES = [
  { id: 1,  title: "Groceries",         amount: 2400, category: "Food & Dining",     date: "2025-12-02", note: "Weekly grocery run" },
  { id: 2,  title: "Uber to office",    amount: 350,  category: "Transport",         date: "2025-12-03", note: "" },
  { id: 3,  title: "Netflix",           amount: 649,  category: "Entertainment",     date: "2025-12-01", note: "" },
  { id: 4,  title: "Electricity bill",  amount: 1800, category: "Bills & Utilities", date: "2025-12-05", note: "December bill" },
  { id: 5,  title: "New shoes",         amount: 3200, category: "Shopping",          date: "2025-12-07", note: "Sale purchase" },
  { id: 6,  title: "Gym membership",    amount: 1200, category: "Health",            date: "2025-12-01", note: "" },
  { id: 7,  title: "Online course",     amount: 1500, category: "Education",         date: "2025-12-10", note: "Udemy course" },
  { id: 8,  title: "Restaurant dinner", amount: 1850, category: "Food & Dining",     date: "2025-12-12", note: "Friend's birthday" },
  { id: 9,  title: "Auto fuel",         amount: 920,  category: "Transport",         date: "2025-12-08", note: "" },
  { id: 10, title: "Movie tickets",     amount: 600,  category: "Entertainment",     date: "2025-12-14", note: "" },
];

export const BUDGET_DEFAULTS = {
  "Food & Dining":    6000,
  "Transport":        3000,
  "Shopping":         5000,
  "Entertainment":    2000,
  "Health":           3000,
  "Bills & Utilities":4000,
  "Education":        2000,
  "Other":            2000,
};

export const TABS = ["Dashboard", "Expenses", "Insights", "Budget"];