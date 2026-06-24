"use client";
import Topbar from "@/components/Topbar";
import { orders, lineEfficiency, monthlyRevenue, efficiencyTrend, fabric } from "@/app/lib/data";
import { fmtINR, fmtNum, pct, stageColor } from "@/app/lib/utils";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, Package, ShoppingCart, AlertTriangle } from "lucide-react";

export default function Dashboard() {
  const totalOrderValue = orders.reduce((s, o) => s + o.value, 0);
  const activeOrders = orders.filter(o => o.stage !== "Dispatched").length;
  const totalWIP = orders.filter(o => !["Dispatched","Packing"].includes(o.stage)).reduce((s, o) => s + (o.qty - o.completed), 0);
  const avgEff = Math.round(lineEfficiency.reduce((s, l) => s + l.actual, 0) / lineEfficiency.length);
  const lowStock = fabric.filter(f => f.stock < f.reorder);
  const stageMap: Record<string, { qty: number; orders: number }> = {};
  orders.forEach(o => {
    if (!stageMap[o.stage]) stageMap[o.stage] = { qty: 0, orders: 0 };
    stageMap[o.stage].qty += o.qty - o.completed;
    stageMap[o.stage].orders++;
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Topbar title="Operations Dashboard" sub="June 2026 · Ahmedabad Garments Pvt. Ltd." />
      <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
          {[
            { label: "Order book value", value: fmtINR(totalOrderValue), sub: `${activeOrders} active orders`, icon: ShoppingCart, color: "#4F46E5", bg: "#EDE9FE", trend: "+12%" },
            { label: "Total WIP pieces", value: fmtNum(totalWIP), sub: "Across 4 lines", icon: Package, color: "#0891B2", bg: "#CFFAFE", trend: "" },
            { label: "Avg line efficiency", value: `${avgEff}%`, sub: "Target: 80%", icon: TrendingUp, color: "#059669", bg: "#D1FAE5", trend: "+4%" },
            { label: "Low stock alerts", value: String(lowStock.length), sub: "Items below reorder", icon: AlertTriangle, color: "#D97706", bg: "#FEF3C7", trend: "" },
          ].map(({ label, value, sub, icon: Icon, color, bg, trend }) => (
            <div key={label} className="stat-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} color={color} />
                </div>
                {trend && <span className="badge badge-green" style={{ fontSize: 11 }}>{trend}</span>}
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#0F172A", marginBottom: 3 }}>{value}</div>
              <div style={{ fontSize: 12, color: "#64748B" }}>{label}</div>
              <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{sub}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Monthly revenue (₹ Lakhs)</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyRevenue} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v}L`} />
                <Tooltip formatter={(v: number) => [`₹${v}L`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#4F46E5" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>WIP by stage</div>
            {[
              { stage:"Cutting", color:"#3B82F6", badge:"badge-blue" },
              { stage:"Sewing", color:"#8B5CF6", badge:"badge-purple" },
              { stage:"Finishing", color:"#14B8A6", badge:"badge-teal" },
              { stage:"Packing", color:"#F59E0B", badge:"badge-amber" },
              { stage:"Dispatched", color:"#10B981", badge:"badge-green" },
            ].map(({ stage, color, badge }) => {
              const d = stageMap[stage] ?? { qty:0, orders:0 };
              return (
                <div key={stage} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:color, flexShrink:0 }} />
                  <div style={{ flex:1, fontSize:13, color:"#374151" }}>{stage}</div>
                  <span className={`badge ${badge}`}>{d.orders} orders</span>
                  <div style={{ fontSize:12, color:"#94A3B8", width:70, textAlign:"right" }}>{fmtNum(d.qty)} pcs</div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Line efficiency trend</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={efficiencyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize:12 }} />
                <YAxis domain={[55,90]} tick={{ fontSize:12 }} tickFormatter={v => `${v}%`} />
                <Tooltip formatter={(v: number) => [`${v}%`,"Efficiency"]} />
                <Line type="monotone" dataKey="eff" stroke="#4F46E5" strokeWidth={2} dot={{ r:4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Today — line efficiency</div>
            {lineEfficiency.map(l => (
              <div key={l.line} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}>
                  <span style={{ color:"#374151" }}>{l.line}</span>
                  <span style={{ fontWeight:600, color: l.actual >= l.target ? "#059669" : l.actual >= 70 ? "#D97706" : "#DC2626" }}>{l.actual}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${l.actual}%`, background: l.actual >= l.target ? "#10B981" : l.actual >= 70 ? "#F59E0B" : "#EF4444" }} />
                </div>
                <div style={{ fontSize:11, color:"#94A3B8", marginTop:3 }}>{l.workers} workers · {fmtNum(l.output)} pcs · {l.style}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontWeight:600, fontSize:14 }}>Active orders</div>
            <a href="/orders" style={{ fontSize:13, color:"#4F46E5", textDecoration:"none" }}>View all →</a>
          </div>
          <table>
            <thead><tr><th>Order ID</th><th>Buyer</th><th>Style</th><th>Qty</th><th>Progress</th><th>Stage</th><th>Due</th></tr></thead>
            <tbody>
              {orders.slice(0,6).map(o => (
                <tr key={o.id}>
                  <td><span style={{ fontFamily:"monospace", fontSize:13, fontWeight:600, color:"#4F46E5" }}>{o.id}</span></td>
                  <td>{o.buyer}</td>
                  <td style={{ color:"#64748B" }}>{o.style}</td>
                  <td>{fmtNum(o.qty)}</td>
                  <td style={{ width:140 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div className="progress-bar" style={{ flex:1 }}>
                        <div className="progress-fill" style={{ width:`${pct(o.completed, o.qty)}%`, background:"#4F46E5" }} />
                      </div>
                      <span style={{ fontSize:12, color:"#64748B", flexShrink:0 }}>{pct(o.completed, o.qty)}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${stageColor(o.stage)}`}>{o.stage}</span></td>
                  <td style={{ fontSize:13, color:"#64748B" }}>{o.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
