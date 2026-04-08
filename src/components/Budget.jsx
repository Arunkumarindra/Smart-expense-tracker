import { CATEGORIES } from "../constants/data";
import { fmt, getCatColor, getCatIcon } from "../utils/helpers";

export default function Budget({ budgets, setBudgets, byCategory }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, margin: "0 0 8px" }}>Manage Budgets</h2>
      <p style={{ color: "#888780", marginBottom: 24, fontSize: 14 }}>
        Set monthly limits per category. Changes apply instantly across all tabs.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {CATEGORIES.map(cat => {
          const spent  = byCategory.find(c => c.name === cat.name)?.value || 0;
          const budget = budgets[cat.name] || 0;
          const pct    = budget ? Math.min(100, (spent / budget) * 100) : 0;
          const over   = spent > budget && budget > 0;
          const barColor = pct >= 100 ? "#E24B4A" : pct >= 80 ? "#EF9F27" : cat.color;

          return (
            <div key={cat.name} style={{
              background: "#fff", border: "1px solid #E8E7E2",
              borderRadius: 14, padding: 20,
              borderTop: `3px solid ${cat.color}`,  // colored top accent per category
            }}>
              {/* Card header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 22 }}>{cat.icon}</span>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{cat.name}</span>
                {over && (
                  <span style={{ marginLeft: "auto", fontSize: 11, background: "#FCEBEB", color: "#A32D2D", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>
                    OVER
                  </span>
                )}
              </div>

              {/* Budget input */}
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 12, color: "#888780", display: "block", marginBottom: 6 }}>Budget limit (₹)</label>
                <input
                  type="number"
                  value={budgets[cat.name] || ""}
                  onChange={e => setBudgets(prev => ({ ...prev, [cat.name]: +e.target.value }))}
                  placeholder="Set limit..."
                  style={{
                    width: "100%", padding: "10px 14px",
                    border: "1.5px solid #E8E7E2", borderRadius: 10,
                    fontSize: 16, fontWeight: 600, fontFamily: "inherit",
                    outline: "none", boxSizing: "border-box",
                  }}
                />
              </div>

              {/* Spent vs budget display */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: "#888780" }}>Spent: <strong style={{ color: "#2C2C2A" }}>{fmt(spent)}</strong></span>
                {budget > 0 && (
                  <span style={{ color: over ? "#A32D2D" : "#3B6D11", fontWeight: 500 }}>
                    {Math.round(pct)}%
                  </span>
                )}
              </div>

              {/* Progress bar */}
              {budget > 0 && (
                <div style={{ height: 8, borderRadius: 4, background: "#E8E7E2", overflow: "hidden" }}>
                  <div style={{ width: pct + "%", height: "100%", borderRadius: 4, background: barColor, transition: "width 0.4s ease" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}