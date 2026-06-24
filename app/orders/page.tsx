"use client";
import Topbar from "@/components/Topbar";
import { orders, buyers } from "@/app/lib/data";
import { fmtINR, fmtNum, pct, stageColor } from "@/app/lib/utils";
import { useState } from "react";
import { Filter } from "lucide-react";

export default function Orders() {
  const [stageFilter, setStageFilter] = useState("All");
  const [buyerFilter, setBuyerFilter] = useState("All");
  const stages = ["All", ...Array.from(new Set(orders.map(o => o.stage)))];
  const buyerList = ["All", ...Array.from(new Set(orders.map(o => o.buyer)))];
  const filtered = orders.filter(o =>
    (stageFilter === "All" || o.stage === stageFilter) &&
    (buyerFilter === "All" || o.buyer === buyerFilter)
  );
  const totalValue = filtered.reduce((s, o) => s + o.value, 0);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Order Management" sub={`${orders.length} total orders · ${fmtINR(orders.reduce((s,o)=>s+o.value,0))} total value`} />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        {/* Summary */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Total orders", value: orders.length, color:"#4F46E5" },
            { label:"Total value", value: fmtINR(orders.reduce((s,o)=>s+o.value,0)), color:"#059669" },
            { label:"In production", value: orders.filter(o=>["Cutting","Sewing","Finishing"].includes(o.stage)).length, color:"#8B5CF6" },
            { label:"Dispatched", value: orders.filter(o=>o.stage==="Dispatched").length, color:"#0891B2" },
          ].map(({label,value,color}) => (
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
            </div>
          ))}
        </div>
        {/* Filters */}
        <div className="card" style={{ padding:"14px 20px", marginBottom:16, display:"flex", gap:16, alignItems:"center" }}>
          <Filter size={15} color="#64748B" />
          <div style={{ display:"flex", gap:10, alignItems:"center", flex:1 }}>
            <select value={stageFilter} onChange={e=>setStageFilter(e.target.value)} style={{ width:160 }}>
              {stages.map(s=><option key={s}>{s}</option>)}
            </select>
            <select value={buyerFilter} onChange={e=>setBuyerFilter(e.target.value)} style={{ width:160 }}>
              {buyerList.map(b=><option key={b}>{b}</option>)}
            </select>
            <span style={{ fontSize:13, color:"#64748B" }}>{filtered.length} results · {fmtINR(totalValue)}</span>
          </div>
        </div>
        {/* Table */}
        <div className="card">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Buyer</th><th>Style</th><th>Category</th><th>Qty</th><th>Value</th><th>Progress</th><th>Stage</th><th>Due Date</th><th>Priority</th></tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td><span style={{ fontFamily:"monospace", fontWeight:600, color:"#4F46E5" }}>{o.id}</span></td>
                  <td><span style={{ fontWeight:500 }}>{o.buyer}</span></td>
                  <td style={{ color:"#374151", maxWidth:180 }}>{o.style}</td>
                  <td><span className="badge badge-gray">{o.category}</span></td>
                  <td>{fmtNum(o.qty)}</td>
                  <td style={{ fontWeight:500 }}>{fmtINR(o.value)}</td>
                  <td style={{ width:160 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div className="progress-bar" style={{ flex:1 }}>
                        <div className="progress-fill" style={{ width:`${pct(o.completed,o.qty)}%`, background:"#4F46E5" }} />
                      </div>
                      <span style={{ fontSize:12, color:"#64748B", width:32, textAlign:"right" }}>{pct(o.completed,o.qty)}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${stageColor(o.stage)}`}>{o.stage}</span></td>
                  <td style={{ fontSize:13, color:"#64748B" }}>{o.due}</td>
                  <td><span className={`badge ${o.priority==="High"?"badge-red":o.priority==="Low"?"badge-gray":"badge-blue"}`}>{o.priority}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
