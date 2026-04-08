import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { fmt, getCatIcon } from "../utils/helpers";
import { MONTHS } from "../constants/data";

export default function Insights({ expenses, budgets, byCategory }) {
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);

  // Build smart insight messages based on budget vs actual
  const insights = useMemo(() => {
    const tips = [];
    byCategory.forEach(c => {
      const b = budgets[c.name];
      if (!b) return;
      const pct = (c.value / b) * 100;
      if (pct > 100)
        tips.push({ type: "danger",  icon: "⚠️", text: `${c.name} is over budget by ${fmt(c.value - b)} (${Math.round(pct - 100)}% over)` });
      else if (pct > 80)
        tips.push({ type: "warning", icon: "📊", text: `${c.name} is at ${Math.round(pct)}% of budget — ${fmt(b - c.value)} left` });
    });

    if (byCategory[0])
      tips.push({ type: "info", icon: "💡", text: `Top spend: ${byCategory[0].name} at ${fmt(byCategory[0].value)} (${Math.round((byCategory[0].value / totalSpent) * 100)}% of total)` });

    tips.push({ type: "info", icon: "📅", text: `Average daily spend: ${fmt(totalSpent / 30)}` });
    return tips;
  }, [byCategory, budgets, totalSpent]);

  // Monthly aggregation for the line chart
  const byMonth = MONTHS.reduce((acc, m, i) => {
    const total = expenses.filter(e => new Date(e.date).getMonth() === i).reduce((s, e) => s + e.amount, 0);
    if (total > 0) acc.push({ month: m, amount: total });
    return acc;
  }, []);

  const bgMap  = { danger: "#FCEBEB", warning: "#FAEEDA", info: "#E6F1FB" };
  const bdrMap = { danger: "#F7C1C1", warning: "#FAC775", info: "#B5D4F4" };
  const clrMap = { danger: "#A32D2D", warning: "#854F0B", info: "#185FA5" };

  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, margin: "0 0 24px" }}>Smart Insights</h2>

      {/* Insight cards */}
      <div style={{ marginBottom: 28 }}>
        {insights.map((ins, i) => (
          <div key={i} style={{
            padding: "14px 16px", borderRadius: 12, display: "flex",
            gap: 12, alignItems: "flex-start", marginBottom: 10,
            background: bgMap[ins.type], border: `1px solid ${bdrMap[ins.type]}`,
          }}>
            <span style={{ fontSize: 20 }}>{ins.icon}</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: clrMap[ins.type], lineHeight: 1.5 }}>
              {ins.text}
            </span>
          </div>
        ))}
      </div>

      {/* Category progress bars vs budget */}
      <div style={{ background: "#fff", border: "1px solid #E8E7E2", borderRadius: 14, padding: 20, marginBottom: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 20 }}>Category vs Budget</div>
        {byCategory.map(cat => {
          const b = budgets[cat.name] || 0;
          const pct = b ? Math.min(100, (cat.value / b) * 100) : 100;
          const barColor = pct >= 100 ? "#E24B4A" : pct >= 80 ? "#EF9F27" : cat.color;
          return (
            <div key={cat.name} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{getCatIcon(cat.name)} {cat.name}</span>
                <span style={{ fontSize: 13, color: "#888780" }}>{fmt(cat.value)}{b ? " / " + fmt(b) : ""}</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: "#E8E7E2", overflow: "hidden" }}>
                <div style={{ width: pct + "%", height: "100%", borderRadius: 4, background: barColor, transition: "width 0.6s ease" }} />
              </div>
              {b > 0 && <div style={{ fontSize: 11, color: "#B4B2A9", marginTop: 4 }}>{Math.round(pct)}% used</div>}
            </div>
          );
        })}
      </div>

      {/* Spending trend line chart */}
      <div style={{ background: "#fff", border: "1px solid #E8E7E2", borderRadius: 14, padding: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>Spending Trend</div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={byMonth}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1EFE8" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#888780" }} />
            <YAxis tick={{ fontSize: 12, fill: "#888780" }} tickFormatter={v => "₹" + (v / 1000).toFixed(0) + "k"} />
            <Tooltip formatter={v => fmt(v)} />
            <Line type="monotone" dataKey="amount" stroke="#534AB7" strokeWidth={3} dot={{ fill: "#534AB7", r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}