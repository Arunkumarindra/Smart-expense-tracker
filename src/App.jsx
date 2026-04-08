import { useState, useMemo, useCallback } from "react";
import Header    from "./components/Header";
import Dashboard from "./components/Dashboard";
import Expenses  from "./components/Expenses";
import Insights  from "./components/Insights";
import Budget    from "./components/Budget";
import ExpenseForm, { EMPTY_FORM } from "./components/ExpenseForm";
import { SAMPLE_EXPENSES, BUDGET_DEFAULTS } from "./constants/data";
import { getCatColor } from "./utils/helpers";

export default function App() {
  // Core data state
  const [expenses, setExpenses] = useState(SAMPLE_EXPENSES);
  const [budgets,  setBudgets]  = useState(BUDGET_DEFAULTS);

  // UI state
  const [tab,      setTab]      = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editId,   setEditId]   = useState(null);      // null = adding new
  const [form,     setForm]     = useState(EMPTY_FORM);
  const [toast,    setToast]    = useState(null);      // { msg, type }

  // Derived data shared across multiple tabs
  // useMemo so it's only recalculated when expenses change
  const byCategory = useMemo(() => {
    const map = {};
    expenses.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount; });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value, color: getCatColor(name) }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  // Show a toast notification that auto-dismisses after 2.5s
  const notify = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  }, []);

  // Open the form modal for adding a new expense
  const openAdd = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(true);
  };

  // Open the form modal pre-filled for editing
  const openEdit = (exp) => {
    setForm({ title: exp.title, amount: String(exp.amount), category: exp.category, date: exp.date, note: exp.note });
    setEditId(exp.id);
    setShowForm(true);
    setTab("Expenses");
  };

  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    notify("Expense deleted", "info");
  };

  const handleSubmit = () => {
    // Validation
    if (!form.title || !form.amount || !form.date) { notify("Fill all required fields", "error"); return; }
    if (isNaN(+form.amount) || +form.amount <= 0)  { notify("Enter a valid amount",      "error"); return; }

    if (editId !== null) {
      // Update existing expense
      setExpenses(prev => prev.map(e => e.id === editId ? { ...e, ...form, amount: +form.amount } : e));
      notify("Expense updated!");
    } else {
      // Add new expense — Date.now() gives a unique numeric ID
      setExpenses(prev => [...prev, { ...form, amount: +form.amount, id: Date.now() }]);
      notify("Expense added!");
    }

    setShowForm(false);
    setEditId(null);
    setForm(EMPTY_FORM);
  };

  // Toast color config
  const toastColors = {
    success: { bg: "#EAF3DE", color: "#3B6D11", border: "#C0DD97" },
    error:   { bg: "#FCEBEB", color: "#A32D2D", border: "#F7C1C1" },
    info:    { bg: "#E6F1FB", color: "#185FA5", border: "#B5D4F4" },
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", minHeight: "100vh", background: "#F7F6F3" }}>

      {/* Toast notification */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 999,
          padding: "12px 20px", borderRadius: 10,
          fontWeight: 500, fontSize: 14,
          background: toastColors[toast.type].bg,
          color:      toastColors[toast.type].color,
          border:    `1px solid ${toastColors[toast.type].border}`,
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        }}>
          {toast.msg}
        </div>
      )}

      <Header tab={tab} setTab={setTab} onAdd={openAdd} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px" }}>
        {tab === "Dashboard" && <Dashboard expenses={expenses} budgets={budgets} byCategory={byCategory} />}
        {tab === "Expenses"  && <Expenses  expenses={expenses} onEdit={openEdit} onDelete={handleDelete} />}
        {tab === "Insights"  && <Insights  expenses={expenses} budgets={budgets} byCategory={byCategory} />}
        {tab === "Budget"    && <Budget    budgets={budgets} setBudgets={setBudgets} byCategory={byCategory} />}
      </main>

      {showForm && (
        <ExpenseForm
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          onClose={() => { setShowForm(false); setEditId(null); }}
          isEdit={editId !== null}
        />
      )}
    </div>
  );
}