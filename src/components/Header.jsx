import { TABS } from "../constants/data";

export default function Header({ tab, setTab, onAdd }) {
  return (
    <header style={{
      background: "#fff",
      borderBottom: "1px solid #E8E7E2",
      padding: "0 24px",
      position: "sticky",
      top: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 60,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22 }}>💰</span>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20, fontWeight: 700, color: "#2C2C2A"
        }}>
          SpendWise
        </span>
      </div>

      {/* Tab navigation */}
      <nav style={{ display: "flex", gap: 4 }}>
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              background: tab === t ? "#534AB7" : "none",
              color:      tab === t ? "#fff"    : "#888780",
              border: "none",
              cursor: "pointer",
              padding: "10px 18px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              transition: "all 0.2s",
            }}
          >
            {t}
          </button>
        ))}
      </nav>

      {/* Add expense button */}
      <button onClick={onAdd} style={{
        display: "flex", alignItems: "center", gap: 8,
        background: "linear-gradient(135deg, #534AB7, #7F77DD)",
        color: "#fff", border: "none", borderRadius: 12,
        padding: "12px 22px", fontSize: 15, fontWeight: 600,
        cursor: "pointer",
      }}>
        + Add Expense
      </button>
    </header>
  );
}