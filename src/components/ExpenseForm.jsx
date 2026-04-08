import { CATEGORIES } from "../constants/data";

// Default blank form shape — used when adding new expenses
export const EMPTY_FORM = {
  title: "",
  amount: "",
  category: "Food & Dining",
  date: new Date().toISOString().slice(0, 10), // "YYYY-MM-DD"
  note: "",
};

export default function ExpenseForm({ form, setForm, onSubmit, onClose, isEdit }) {
  return (
    // Overlay backdrop — clicking outside closes the modal
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      <div style={{
        background: "#fff", borderRadius: 20,
        padding: 32, width: "100%", maxWidth: 440,
      }}>
        {/* Modal header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, margin: 0 }}>
            {isEdit ? "Edit Expense" : "New Expense"}
          </h3>
          <button onClick={onClose} style={{
            background: "#F1EFE8", border: "none",
            borderRadius: 8, width: 32, height: 32,
            cursor: "pointer", fontSize: 16, color: "#5F5E5A"
          }}>✕</button>
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          <Field label="Title *">
            <input
              style={inputStyle}
              placeholder="e.g. Grocery shopping"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            />
          </Field>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="Amount (₹) *">
              <input
                style={inputStyle} type="number" placeholder="0"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
              />
            </Field>
            <Field label="Date *">
              <input
                style={inputStyle} type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              />
            </Field>
          </div>

          <Field label="Category">
            <select
              style={inputStyle}
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.map(c => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </Field>

          <Field label="Note (optional)">
            <input
              style={inputStyle} placeholder="Any additional note..."
              value={form.note}
              onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
            />
          </Field>

          <button onClick={onSubmit} style={{
            marginTop: 8, padding: 14,
            background: "linear-gradient(135deg, #534AB7, #7F77DD)",
            color: "#fff", border: "none", borderRadius: 10,
            fontSize: 15, fontWeight: 600, cursor: "pointer",
          }}>
            {isEdit ? "Update Expense" : "Add Expense"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Small helper component to avoid repeating label markup
function Field({ label, children }) {
  return (
    <div>
      <label style={{ fontSize: 13, color: "#888780", fontWeight: 500, display: "block", marginBottom: 6 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "11px 14px",
  border: "1.5px solid #E8E7E2", borderRadius: 10,
  fontSize: 15, outline: "none", fontFamily: "inherit",
  boxSizing: "border-box",
};