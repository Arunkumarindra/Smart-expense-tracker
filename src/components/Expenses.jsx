import { useState, useMemo } from "react";
import { CATEGORIES } from "../constants/data";
import { fmt, getCatColor, getCatIcon } from "../utils/helpers";

export default function Expenses({ expenses, onEdit, onDelete }) {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [sort,     setSort]     = useState("date-desc");

  // useMemo re-runs only when expenses/search/category/sort changes
  const filtered = useMemo(() => {
    let list = [...expenses];

    if (category !== "All")
      list = list.filter(e => e.category === category);

    if (search.trim())
      list = list.filter(e =>
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.category.toLowerCase().includes(search.toLowerCase())
      );

    const sorters = {
      "date-desc":   (a, b) => new Date(b.date) - new Date(a.date),
      "date-asc":    (a, b) => new Date(a.date) - new Date(b.date),
      "amount-desc": (a, b) => b.amount - a.amount,
      "amount-asc":  (a, b) => a.amount - b.amount,
    };
    list.sort(sorters[sort]);
    return list;
  }, [expenses, search, category, sort]);

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, margin: 0 }}>All Expenses</h2>
        <span style={{ fontSize: 14, color: "#888780" }}>{filtered.length} transactions · {fmt(total)}</span>
      </div>

      {/* Search + Sort controls */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <input
          style={{ flex: 1, padding: "10px 14px", border: "1.5px solid #E8E7E2", borderRadius: 10, fontSize: 15, fontFamily: "inherit", outline: "none" }}
          placeholder="🔍  Search expenses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          style={{ padding: "10px 14px", border: "1.5px solid #E8E7E2", borderRadius: 10, fontSize: 14, fontFamily: "inherit", outline: "none" }}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      {/* Category filter chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {["All", ...CATEGORIES.map(c => c.name)].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "5px 14px", borderRadius: 20, fontSize: 13,
              cursor: "pointer", fontWeight: 500, fontFamily: "inherit",
              background: category === cat ? "#534AB7" : "#fff",
              color:      category === cat ? "#fff"    : "#5F5E5A",
              border: `1px solid ${category === cat ? "#534AB7" : "#ddd"}`,
              transition: "all 0.2s",
            }}
          >
            {cat !== "All" ? getCatIcon(cat) + " " : ""}{cat}
          </button>
        ))}
      </div>

      {/* Expense rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", color: "#888780", padding: "60px 0" }}>No expenses found</div>
        )}
        {filtered.map(exp => (
          <div key={exp.id} style={{
            background: "#fff", border: "1px solid #E8E7E2", borderRadius: 12,
            padding: "14px 16px", display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: getCatColor(exp.category) + "22",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, flexShrink: 0,
            }}>
              {getCatIcon(exp.category)}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{exp.title}</div>
              <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>
                <span style={{
                  background: getCatColor(exp.category) + "20",
                  color: getCatColor(exp.category),
                  padding: "2px 8px", borderRadius: 20,
                  fontWeight: 500, fontSize: 11, marginRight: 8,
                }}>
                  {exp.category}
                </span>
                {exp.date}{exp.note ? " · " + exp.note : ""}
              </div>
            </div>

            <div style={{ fontWeight: 700, fontSize: 18, minWidth: 80, textAlign: "right" }}>
              {fmt(exp.amount)}
            </div>

            <div style={{ display: "flex", gap: 4 }}>
              <button onClick={() => onEdit(exp)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, background: "#E6F1FB", color: "#185FA5" }}>Edit</button>
              <button onClick={() => onDelete(exp.id)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, background: "#FCEBEB", color: "#A32D2D" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}