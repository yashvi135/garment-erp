"use client";
import Topbar from "@/components/Topbar";
import { suppliers } from "@/app/lib/data";

export default function Suppliers() {
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Supplier Management" sub="Vendor performance & active purchase orders" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Total suppliers", value:suppliers.length, color:"#4F46E5" },
            { label:"Active POs", value:suppliers.reduce((s,x)=>s+x.activePos,0), color:"#059669" },
            { label:"Avg on-time delivery", value:`${Math.round(suppliers.reduce((s,x)=>s+x.onTime,0)/suppliers.length)}%`, color:"#0891B2" },
            { label:"Avg quality score", value:`${Math.round(suppliers.reduce((s,x)=>s+x.quality,0)/suppliers.length)}%`, color:"#D97706" },
          ].map(({label,value,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <table>
            <thead><tr><th>ID</th><th>Supplier name</th><th>Type</th><th>Location</th><th>Contact</th><th>Rating</th><th>On-time %</th><th>Quality %</th><th>Active POs</th><th>Status</th></tr></thead>
            <tbody>
              {suppliers.map(s=>(
                <tr key={s.id}>
                  <td><span style={{ fontFamily:"monospace", fontWeight:600, color:"#4F46E5", fontSize:12 }}>{s.id}</span></td>
                  <td style={{ fontWeight:600 }}>{s.name}</td>
                  <td><span className="badge badge-purple">{s.type}</span></td>
                  <td style={{ color:"#64748B" }}>{s.city}, {s.country}</td>
                  <td style={{ color:"#64748B" }}>{s.contact}</td>
                  <td>
                    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                      <span style={{ color:"#F59E0B" }}>★</span>
                      <span style={{ fontWeight:600 }}>{s.rating}</span>
                    </div>
                  </td>
                  <td><span style={{ fontWeight:600, color:s.onTime>=95?"#059669":s.onTime>=85?"#D97706":"#DC2626" }}>{s.onTime}%</span></td>
                  <td><span style={{ fontWeight:600, color:s.quality>=97?"#059669":s.quality>=90?"#D97706":"#DC2626" }}>{s.quality}%</span></td>
                  <td style={{ textAlign:"center" }}><span className="badge badge-blue">{s.activePos}</span></td>
                  <td><span className={`badge ${s.onTime>=90?"badge-green":"badge-amber"}`}>{s.onTime>=90?"Active":"Watch"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
