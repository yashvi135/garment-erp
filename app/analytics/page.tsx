"use client";
import Topbar from "@/components/Topbar";
import { monthlyRevenue, orders, buyers, efficiencyTrend } from "@/app/lib/data";
import { fmtINR } from "@/app/lib/utils";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const buyerRevenue = buyers.map(b=>({
  name: b.name,
  value: b.ytdValue,
  orders: b.orders,
}));

const ordersByCategory = (() => {
  const m: Record<string,number> = {};
  orders.forEach(o=>{ m[o.category]=(m[o.category]||0)+o.value; });
  return Object.entries(m).map(([name,value])=>({ name, value }));
})();

const PIE_COLORS = ["#4F46E5","#8B5CF6","#14B8A6","#F59E0B","#EF4444","#10B981"];

export default function Analytics() {
  const ytdRevenue = buyers.reduce((s,b)=>s+b.ytdValue,0);
  const totalOrders = buyers.reduce((s,b)=>s+b.orders,0);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Analytics" sub="YTD performance & business intelligence" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"YTD revenue", value:fmtINR(ytdRevenue), sub:"Jan–Jun 2026", color:"#4F46E5" },
            { label:"Total orders YTD", value:totalOrders, sub:"All buyers", color:"#059669" },
            { label:"Avg order value", value:fmtINR(ytdRevenue/totalOrders), sub:"Per order", color:"#0891B2" },
            { label:"Active buyers", value:buyers.length, sub:"Regular buyers", color:"#D97706" },
          ].map(({label,value,sub,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
              <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr", gap:16, marginBottom:16 }}>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Monthly revenue trend — 2026</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize:12 }} />
                <YAxis tick={{ fontSize:12 }} tickFormatter={v=>`₹${v}L`} />
                <Tooltip formatter={(v:number)=>[`₹${v}L`,"Revenue"]} />
                <Line type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={2.5} dot={{ r:5, fill:"#4F46E5" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Revenue by category</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={ordersByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={45} label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                  {ordersByCategory.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v:number)=>[fmtINR(v),"Value"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Revenue by buyer — YTD</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={buyerRevenue} layout="vertical" barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize:12 }} tickFormatter={v=>fmtINR(v)} />
                <YAxis type="category" dataKey="name" tick={{ fontSize:12 }} width={60} />
                <Tooltip formatter={(v:number)=>[fmtINR(v),"Revenue"]} />
                <Bar dataKey="value" fill="#4F46E5" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16 }}>Line efficiency trend</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={efficiencyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize:12 }} />
                <YAxis domain={[55,90]} tick={{ fontSize:12 }} tickFormatter={v=>`${v}%`} />
                <Tooltip formatter={(v:number)=>[`${v}%`,"Efficiency"]} />
                <Line type="monotone" dataKey="eff" stroke="#10B981" strokeWidth={2.5} dot={{ r:5, fill:"#10B981" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ marginTop:16 }}>
          <div style={{ padding:"14px 20px", borderBottom:"1px solid #F1F5F9", fontWeight:600, fontSize:14 }}>Buyer performance scorecard</div>
          <table>
            <thead><tr><th>Buyer</th><th>Country</th><th>YTD orders</th><th>YTD revenue</th><th>Avg order value</th><th>Share %</th></tr></thead>
            <tbody>
              {buyers.sort((a,b)=>b.ytdValue-a.ytdValue).map(b=>(
                <tr key={b.name}>
                  <td style={{ fontWeight:600 }}>{b.name}</td>
                  <td style={{ color:"#64748B" }}>{b.country}</td>
                  <td>{b.orders}</td>
                  <td style={{ fontWeight:600, color:"#4F46E5" }}>{fmtINR(b.ytdValue)}</td>
                  <td>{fmtINR(b.ytdValue/b.orders)}</td>
                  <td>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div className="progress-bar" style={{ flex:1 }}>
                        <div className="progress-fill" style={{ width:`${Math.round(b.ytdValue/ytdRevenue*100)}%`, background:"#4F46E5" }} />
                      </div>
                      <span style={{ fontSize:12, color:"#64748B", width:35 }}>{Math.round(b.ytdValue/ytdRevenue*100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
