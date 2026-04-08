import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";
import { fmt, getCatColor, getCatIcon } from "../utils/helpers";
import { MONTHS } from "../constants/data";

export default function Dashboard({ expenses, budgets, byCategory }) {
  // Aggregate spending per month for the bar chart
  const byMonth = MONTHS.reduce((acc, m, i) => {
    const total = expenses
      .filter(e => new Date(e.date).getMonth() === i)
      .reduce((s, e) => s + e.amount, 0);
    if (total > 0) acc.push({ month: m, amount: total });
    return acc;
  }, []);

  const totalSpent  = expenses.reduce((s, e) => s + e.amount, 0);
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  const remaining   = totalBudget - totalSpent;
  const overBudget  = byCategory.filter(c => budgets[c.name] && c.value > budgets[c.name]);

  return (
    <div>
      <h2 style={headingStyle}>Overview</h2>

      {/* Summary stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Spent",   value: fmt(totalSpent),             color: "#534AB7", bg: "#EEEDFE" },
          { label: "Total Budget",  value: fmt(totalBudget),            color: "#1D9E75", bg: "#E1F5EE" },
          { label: "Remaining",     value: fmt(Math.abs(remaining)),    color: remaining >= 0 ? "#185FA5" : "#A32D2D", bg: remaining >= 0 ? "#E6F1FB" : "#FCEBEB" },
          { label: "Transactions",  value: expenses.length,             color: "#BA7517", bg: "#FAEEDA" },
        ].map(c => (
          <div key={c.label} style={cardStyle}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: c.bg, marginBottom: 12 }} />
            <div style={{ fontSize: 13, color: "#888780", marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Over-budget warning banner */}
      {overBudget.length > 0 && (
        <div style={{ background: "#FCEBEB", border: "1px solid #F7C1C1", borderRadius: 14, padding: "16px 20px", marginBottom: 24 }}>
          <div style={{ fontWeight: 600, color: "#A32D2D", marginBottom: 8 }}>⚠️ Over Budget</div>
          {overBudget.map(c => (
            <div key={c.name} style={{ fontSize: 14, color: "#A32D2D" }}>
              {getCatIcon(c.name)} {c.name}: spent {fmt(c.value)} / limit {fmt(budgets[c.name])}
            </div>
          ))}
        </div>
      )}

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>

        {/* Donut chart — category breakdown */}
        <div style={cardStyle}>
          <div style={subheadStyle}>Spend by Category</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={byCategory} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                {byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => fmt(v)} />
            </PieChart>
          </ResponsiveContainer>
          {/* Custom legend */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
            {byCategory.slice(0, 6).map(c => (
              <span key={c.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5F5E5A" }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: c.color, display: "inline-block" }} />
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bar chart — monthly totals */}
        <div style={cardStyle}>
          <div style={subheadStyle}>Monthly Trend</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1EFE8" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#888780" }} />
              <YAxis tick={{ fontSize: 12, fill: "#888780" }} tickFormatter={v => "₹" + (v / 1000).toFixed(0) + "k"} />
              <Tooltip formatter={v => fmt(v)} />
              <Bar dataKey="amount" fill="#7F77DD" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent expenses list */}
      <div style={cardStyle}>
        <div style={subheadStyle}>Recent Expenses</div>
        {[...expenses]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 5)
          .map(exp => (
            <div key={exp.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #F1EFE8" }}>
              <span style={{ fontSize: 20 }}>{getCatIcon(exp.category)}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{exp.title}</div>
                <div style={{ fontSize: 12, color: "#888780" }}>{exp.category} · {exp.date}</div>
              </div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{fmt(exp.amount)}</div>
            </div>
          ))}
      </div>
    </div>
  );
}

const headingStyle = { fontFamily: "'Playfair Display', serif", fontSize: 26, margin: "0 0 24px" };
const subheadStyle  = { fontWeight: 600, fontSize: 16, marginBottom: 16 };
const cardStyle     = { background: "#fff", border: "1px solid #E8E7E2", borderRadius: 14, padding: 20 };