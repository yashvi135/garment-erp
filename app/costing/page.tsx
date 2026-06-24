"use client";
import Topbar from "@/components/Topbar";
import { styles } from "@/app/lib/data";
import { calcCMTCost } from "@/app/lib/utils";
import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function Costing() {
  const [selId, setSelId] = useState(styles[0].id);
  const sel = styles.find(s => s.id === selId) || styles[0];
  const [fabPrice, setFabPrice] = useState(sel.fabPrice);
  const [fabCons, setFabCons] = useState(sel.fabCons);
  const [wastage, setWastage] = useState(8);
  const [labRate, setLabRate] = useState(60);
  const [efficiency, setEfficiency] = useState(75);
  const [trims, setTrims] = useState(sel.trims);
  const [overhead, setOverhead] = useState(35);
  const [fob, setFob] = useState(sel.fob);
  const [ordQty, setOrdQty] = useState(5000);

  const handleStyleChange = (id: string) => {
    const s = styles.find(x => x.id === id) || styles[0];
    setSelId(id);
    setFabPrice(s.fabPrice);
    setFabCons(s.fabCons);
    setTrims(s.trims);
    setFob(s.fob);
  };

  const cost = calcCMTCost({ fabPrice, fabCons, wastage, samMin: sel.samMin, labRate, efficiency, trims, overhead });
  const margin = fob > 0 ? ((fob - cost.total) / fob * 100) : 0;
  const orderValue = cost.total * ordQty;
  const pieData = [
    { name: "Fabric (Cut)", value: parseFloat(cost.fabCost.toFixed(2)), color: "#4F46E5" },
    { name: "Labour (Make)", value: parseFloat(cost.labCost.toFixed(2)), color: "#8B5CF6" },
    { name: "Trims (Trim)", value: parseFloat(cost.trimCost.toFixed(2)), color: "#14B8A6" },
    { name: "Overhead", value: parseFloat(cost.overhead.toFixed(2)), color: "#F59E0B" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Topbar title="CMT Costing Engine" sub="Cut-Make-Trim cost calculator with margin analysis" />
      <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
        <div className="card" style={{ padding: "14px 20px", marginBottom: 16, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>Style:</span>
          {styles.map(s => (
            <button key={s.id} onClick={() => handleStyleChange(s.id)} style={{
              padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer",
              background: sel.id === s.id ? "#4F46E5" : "#F8FAFC",
              color: sel.id === s.id ? "#fff" : "#374151",
              border: sel.id === s.id ? "none" : "1px solid #E2E8F0",
            }}>{s.id} — {s.name}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Fabric inputs</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {([
                  ["Fabric price (₹/m)", fabPrice, setFabPrice, 1] as const,
                  ["Consumption (m/pc)", fabCons, setFabCons, 0.1] as const,
                  ["Wastage %", wastage, setWastage, 1] as const,
                ] as [string, number, (v: number) => void, number][]).map(([label, val, setter, step]) => (
                  <div key={label}>
                    <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 4 }}>{label}</label>
                    <input type="number" value={val} step={step} min={0} onChange={e => setter(parseFloat(e.target.value) || 0)} />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 4 }}>SAM (min)</label>
                  <input value={`${sel.samMin} min`} readOnly style={{ background: "#F8FAFC", color: "#94A3B8" }} />
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Labour & overhead</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {([
                  ["Labour rate (₹/hr)", labRate, setLabRate, 1] as const,
                  ["Efficiency %", efficiency, setEfficiency, 1] as const,
                  ["Trims cost (₹/pc)", trims, setTrims, 1] as const,
                  ["Overhead (₹/pc)", overhead, setOverhead, 1] as const,
                ] as [string, number, (v: number) => void, number][]).map(([label, val, setter, step]) => (
                  <div key={label}>
                    <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 4 }}>{label}</label>
                    <input type="number" value={val} step={step} min={0} onChange={e => setter(parseFloat(e.target.value) || 0)} />
                  </div>
                ))}
              </div>
            </div>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Order details</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 4 }}>FOB price (₹/pc)</label>
                  <input type="number" value={fob} step={1} min={0} onChange={e => setFob(parseFloat(e.target.value) || 0)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#64748B", display: "block", marginBottom: 4 }}>Order quantity (pcs)</label>
                  <input type="number" value={ordQty} step={100} min={0} onChange={e => setOrdQty(parseFloat(e.target.value) || 0)} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Cost breakdown</div>
              {[
                { label: "Fabric cost (Cut)", value: cost.fabCost, color: "#4F46E5" },
                { label: "Labour cost (Make)", value: cost.labCost, color: "#8B5CF6" },
                { label: "Trims cost (Trim)", value: cost.trimCost, color: "#14B8A6" },
                { label: "Overhead", value: cost.overhead, color: "#F59E0B" },
              ].map(({ label, value, color }) => {
                const p = cost.total > 0 ? value / cost.total * 100 : 0;
                return (
                  <div key={label} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                      <span style={{ color: "#374151" }}>{label}</span>
                      <span style={{ fontWeight: 600, color: "#0F172A" }}>₹{value.toFixed(2)}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${p}%`, background: color }} />
                    </div>
                    <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{p.toFixed(1)}% of total</div>
                  </div>
                );
              })}
              <div style={{ borderTop: "2px solid #E2E8F0", marginTop: 8, paddingTop: 12 }}>
                {[
                  { label: "Total CMT cost", value: `₹${cost.total.toFixed(2)}`, big: true, color: "" },
                  { label: "FOB price", value: `₹${fob.toFixed(2)}`, big: false, color: "" },
                  { label: "Gross margin", value: `${margin.toFixed(1)}%`, big: true, color: margin >= 15 ? "#059669" : margin >= 10 ? "#D97706" : "#DC2626" },
                  { label: `Order value (${(ordQty / 1000).toFixed(1)}K pcs)`, value: `₹${(orderValue / 100000).toFixed(1)}L`, big: false, color: "" },
                ].map(({ label, value, big, color }) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid #F8FAFC" }}>
                    <span style={{ fontSize: 13, color: "#64748B" }}>{label}</span>
                    <span style={{ fontSize: big ? 18 : 14, fontWeight: big ? 700 : 600, color: color || "#0F172A" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Cost composition</div>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                    {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                {pieData.map(d => (
                  <span key={d.name} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#64748B" }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color, display: "inline-block" }} />
                    {d.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
