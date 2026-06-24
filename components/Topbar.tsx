"use client";
import { Bell, Search } from "lucide-react";

export default function Topbar({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{
      height: 60, background: "#fff", borderBottom: "1px solid #E2E8F0",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", flexShrink: 0,
    }}>
      <div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#0F172A" }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 1 }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#F8FAFC", border: "1px solid #E2E8F0",
          borderRadius: 8, padding: "7px 12px",
        }}>
          <Search size={14} color="#94A3B8" />
          <input
            type="text"
            placeholder="Search..."
            style={{
              border: "none", background: "transparent", outline: "none",
              fontSize: 13, color: "#0F172A", width: 160,
            }}
          />
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: 6 }}>
          <Bell size={18} color="#64748B" />
          <span style={{
            position: "absolute", top: 4, right: 4,
            width: 8, height: 8, background: "#EF4444", borderRadius: "50%",
            border: "2px solid #fff",
          }} />
        </button>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "#4F46E5", display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer",
        }}>
          AG
        </div>
      </div>
    </div>
  );
}
