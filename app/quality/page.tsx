"use client";
import Topbar from "@/components/Topbar";
import { qcInspections, aqlTable } from "@/app/lib/data";
import { getAQLRow } from "@/app/lib/utils";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const DEFECT_TYPES = ["stitchSkip","measurement","shade","fabric","trims","soiling"];
const DEFECT_LABELS: Record<string,string> = { stitchSkip:"Stitch skip", measurement:"Measurement", shade:"Shade diff", fabric:"Fabric flaw", trims:"Trim defect", soiling:"Soiling" };

export default function Quality() {
  const [lotSize, setLotSize] = useState(3000);
  const [aqlLevel, setAqlLevel] = useState("2.5");
  const [defects, setDefects] = useState<Record<string,number>>({ stitchSkip:3, measurement:1, shade:0, fabric:0, trims:1, soiling:0 });
  const row = getAQLRow(lotSize, aqlLevel, aqlTable);
  const totalDefects = Object.values(defects).reduce((a,b)=>a+b,0);
  const pass = totalDefects <= (row?.ac ?? 0);
  const dhu = row ? (totalDefects / row.n * 100).toFixed(1) : "0";
  const paretoData = DEFECT_TYPES.map(k=>({ name:DEFECT_LABELS[k], count:defects[k] })).sort((a,b)=>b.count-a.count);
  const totalInspections = qcInspections.length;
  const passed = qcInspections.filter(q=>q.result==="PASS").length;
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Quality Management (AQL)" sub="ISO 2859-1 inspection & DHU tracking" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Total inspections", value:totalInspections, color:"#4F46E5" },
            { label:"Pass rate", value:`${Math.round(passed/totalInspections*100)}%`, color:"#059669" },
            { label:"Failed lots", value:totalInspections-passed, color:"#DC2626" },
            { label:"Avg DHU", value:"2.8", color:"#D97706" },
          ].map(({label,value,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
          {/* AQL Calculator */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>AQL inspector — live calculator</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
              <div>
                <label style={{ fontSize:12, color:"#64748B", display:"block", marginBottom:4 }}>Lot size (pcs)</label>
                <input type="number" value={lotSize} onChange={e=>setLotSize(parseInt(e.target.value)||0)} min={0} step={100} />
              </div>
              <div>
                <label style={{ fontSize:12, color:"#64748B", display:"block", marginBottom:4 }}>AQL level</label>
                <select value={aqlLevel} onChange={e=>setAqlLevel(e.target.value)}>
                  <option value="1.0">1.0 — Critical</option>
                  <option value="2.5">2.5 — Major</option>
                  <option value="4.0">4.0 — Minor</option>
                </select>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
              {[
                { label:"Sample size (ISO 2859-1)", value:`${row?.n ?? 0} pcs` },
                { label:"Accept / Reject", value:`Ac: ${row?.ac ?? 0} / Re: ${row?.re ?? 0}` },
                { label:"Total defects found", value:totalDefects, highlight: true },
                { label:"DHU (Defects/100 units)", value:dhu },
              ].map(({label,value,highlight})=>(
                <div key={label} style={{ background:"#F8FAFC", borderRadius:8, padding:"12px 14px", border:"1px solid #E2E8F0" }}>
                  <div style={{ fontSize:11, color:"#64748B", marginBottom:4 }}>{label}</div>
                  <div style={{ fontSize:18, fontWeight:700, color: highlight&&totalDefects>(row?.ac??0)?"#DC2626":"#0F172A" }}>{value}</div>
                </div>
              ))}
            </div>
            <div style={{ borderRadius:10, padding:"16px 20px", textAlign:"center", background: pass?"#DCFCE7":"#FEE2E2", marginBottom:16 }}>
              <div style={{ fontSize:28, fontWeight:800, color: pass?"#166534":"#991B1B", marginBottom:3 }}>{pass?"✓ PASS":"✗ FAIL"}</div>
              <div style={{ fontSize:13, color: pass?"#15803D":"#B91C1C" }}>{totalDefects} defects · Accept ≤{row?.ac ?? 0} · DHU: {dhu}</div>
            </div>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:10 }}>Log defects by type</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {DEFECT_TYPES.map(k=>(
                <div key={k}>
                  <label style={{ fontSize:11, color:"#64748B", display:"block", marginBottom:3 }}>{DEFECT_LABELS[k]}</label>
                  <input type="number" value={defects[k]} min={0} step={1}
                    onChange={e=>setDefects(d=>({...d,[k]:parseInt(e.target.value)||0}))} />
                </div>
              ))}
            </div>
          </div>
          {/* Defect Pareto */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Defect pareto chart</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={paretoData} layout="vertical" barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize:12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize:12 }} width={90} />
                <Tooltip />
                <Bar dataKey="count" fill="#EF4444" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:10, marginTop:16 }}>Inspection history</div>
            {qcInspections.map(q=>{
              const totalDef = Object.values(q.defects).reduce((a,b)=>a+b,0);
              const dhuVal = (totalDef/q.sampleSize*100).toFixed(1);
              return (
                <div key={q.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #F1F5F9" }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600, color:"#0F172A" }}>{q.id}</div>
                    <div style={{ fontSize:11, color:"#64748B" }}>{q.style} · {q.date} · {q.inspector}</div>
                    <div style={{ fontSize:11, color:"#94A3B8" }}>Lot: {q.lotSize.toLocaleString()} · Sample: {q.sampleSize} · Defects: {totalDef} · DHU: {dhuVal}</div>
                  </div>
                  <span className={`badge ${q.result==="PASS"?"badge-green":"badge-red"}`}>{q.result}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
