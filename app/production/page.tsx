"use client";
import Topbar from "@/components/Topbar";
import { orders, lineEfficiency } from "@/app/lib/data";
import { fmtNum, pct, stageColor } from "@/app/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

const stages = ["Cutting","Sewing","Finishing","Packing","Dispatched"];

export default function Production() {
  const totalOutput = lineEfficiency.reduce((s,l)=>s+l.output,0);
  const totalTarget = lineEfficiency.reduce((s,l)=>s+Math.round(l.workers*480/20*l.target/100),0);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Production Tracker" sub="Live shop floor view · June 24, 2026" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Today's output", value:fmtNum(totalOutput), sub:`Target: ${fmtNum(totalTarget)} pcs`, color:"#4F46E5" },
            { label:"Active lines", value:"4", sub:"120 machines running", color:"#059669" },
            { label:"Total workers", value:"184", sub:"Attendance: 96%", color:"#0891B2" },
            { label:"Bottleneck", value:"Line D", sub:"58% efficiency", color:"#DC2626" },
          ].map(({label,value,sub,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:24, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
              <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:16, marginBottom:16 }}>
          {/* Line efficiency chart */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Line efficiency vs target</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={lineEfficiency} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="line" tick={{ fontSize:12 }} />
                <YAxis domain={[0,100]} tick={{ fontSize:12 }} tickFormatter={v=>`${v}%`} />
                <Tooltip formatter={(v:number)=>[`${v}%`]} />
                <ReferenceLine y={80} stroke="#EF4444" strokeDasharray="5 4" label={{ value:"Target 80%", position:"right", fontSize:11, fill:"#EF4444" }} />
                <Bar dataKey="actual" name="Actual" fill="#4F46E5" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Line details */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Line summary</div>
            {lineEfficiency.map(l => (
              <div key={l.line} style={{ marginBottom:18 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <div>
                    <span style={{ fontSize:14, fontWeight:600, color:"#0F172A" }}>{l.line}</span>
                    <span style={{ fontSize:12, color:"#94A3B8", marginLeft:8 }}>{l.style}</span>
                  </div>
                  <span style={{ fontSize:15, fontWeight:700, color: l.actual>=l.target?"#059669":l.actual>=70?"#D97706":"#DC2626" }}>{l.actual}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${l.actual}%`, background: l.actual>=l.target?"#10B981":l.actual>=70?"#F59E0B":"#EF4444" }} />
                </div>
                <div style={{ display:"flex", gap:16, marginTop:5, fontSize:11, color:"#94A3B8" }}>
                  <span>{l.workers} workers</span>
                  <span>Output: {fmtNum(l.output)} pcs</span>
                  <span>Efficiency: {l.actual}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kanban */}
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Order flow — production kanban</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12 }}>
            {stages.map(stage => {
              const stageOrders = orders.filter(o=>o.stage===stage);
              const colors: Record<string,string> = { Cutting:"#3B82F6", Sewing:"#8B5CF6", Finishing:"#14B8A6", Packing:"#F59E0B", Dispatched:"#10B981" };
              const badges: Record<string,string> = { Cutting:"badge-blue", Sewing:"badge-purple", Finishing:"badge-teal", Packing:"badge-amber", Dispatched:"badge-green" };
              return (
                <div key={stage}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10, paddingBottom:8, borderBottom:`2px solid ${colors[stage]}` }}>
                    <span style={{ fontSize:13, fontWeight:600, color:"#374151" }}>{stage}</span>
                    <span style={{ fontSize:11, background:"#F1F5F9", color:"#64748B", padding:"1px 7px", borderRadius:20 }}>{stageOrders.length}</span>
                  </div>
                  {stageOrders.map(o => (
                    <div key={o.id} style={{ background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"10px 12px", marginBottom:8 }}>
                      <div style={{ fontSize:12, fontWeight:600, color:"#4F46E5", marginBottom:3 }}>{o.id}</div>
                      <div style={{ fontSize:11, color:"#374151", marginBottom:3 }}>{o.buyer}</div>
                      <div style={{ fontSize:11, color:"#64748B", marginBottom:6 }}>{o.style.substring(0,20)}...</div>
                      <div className="progress-bar" style={{ marginBottom:4 }}>
                        <div className="progress-fill" style={{ width:`${pct(o.completed,o.qty)}%`, background:colors[stage] }} />
                      </div>
                      <div style={{ fontSize:11, color:"#94A3B8" }}>{fmtNum(o.completed)}/{fmtNum(o.qty)} pcs</div>
                    </div>
                  ))}
                  {stageOrders.length===0 && <div style={{ fontSize:12, color:"#94A3B8", textAlign:"center", padding:"20px 0" }}>No orders</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
