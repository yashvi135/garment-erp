"use client";
import Topbar from "@/components/Topbar";
import { fabric, trims } from "@/app/lib/data";
import { fmtINR, fmtNum } from "@/app/lib/utils";
import { useState } from "react";

export default function Inventory() {
  const [tab, setTab] = useState<"fabric"|"trims">("fabric");
  const lowFabric = fabric.filter(f=>f.stock<f.reorder);
  const lowTrims = trims.filter(t=>t.stock<t.reorder);
  const totalFabValue = fabric.reduce((s,f)=>s+f.value,0);
  const totalTrimValue = trims.reduce((s,t)=>s+t.value,0);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Inventory Management" sub="Fabric & trims stock levels" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Fabric items", value:fabric.length, sub:fmtINR(totalFabValue)+" value", color:"#4F46E5" },
            { label:"Trims items", value:trims.length, sub:fmtINR(totalTrimValue)+" value", color:"#0891B2" },
            { label:"Fabric low stock", value:lowFabric.length, sub:"Below reorder point", color:"#DC2626" },
            { label:"Trims low stock", value:lowTrims.length, sub:"Below reorder point", color:"#D97706" },
          ].map(({label,value,sub,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
              <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{sub}</div>
            </div>
          ))}
        </div>
        {/* Tabs */}
        <div style={{ display:"flex", gap:8, marginBottom:16 }}>
          {(["fabric","trims"] as const).map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              padding:"8px 20px", borderRadius:8, fontSize:14, fontWeight:500, cursor:"pointer",
              background: tab===t?"#4F46E5":"#fff",
              color: tab===t?"#fff":"#374151",
              border: tab===t?"none":"1px solid #D1D5DB",
            }}>{t==="fabric"?"Fabric Store":"Trims Store"}</button>
          ))}
        </div>
        {tab==="fabric" && (
          <div className="card">
            <table>
              <thead><tr><th>Item ID</th><th>Name</th><th>Supplier</th><th>GSM</th><th>Width</th><th>Dye Lot</th><th>Stock (m)</th><th>Reorder</th><th>Value</th><th>Location</th><th>Status</th></tr></thead>
              <tbody>
                {fabric.map(f=>{
                  const low = f.stock<f.reorder;
                  const critical = f.stock<f.reorder*0.5;
                  return (
                    <tr key={f.id}>
                      <td><span style={{ fontFamily:"monospace", fontWeight:600, color:"#4F46E5", fontSize:12 }}>{f.id}</span></td>
                      <td style={{ fontWeight:500, maxWidth:200 }}>{f.name}</td>
                      <td style={{ color:"#64748B" }}>{f.supplier}</td>
                      <td>{f.gsm}</td>
                      <td>{f.width}"</td>
                      <td style={{ fontFamily:"monospace", fontSize:12 }}>{f.dyeLot}</td>
                      <td><span style={{ fontWeight:600, color: critical?"#DC2626":low?"#D97706":"#059669" }}>{fmtNum(f.stock)}</span></td>
                      <td style={{ color:"#64748B" }}>{fmtNum(f.reorder)}</td>
                      <td>{fmtINR(f.value)}</td>
                      <td style={{ color:"#64748B" }}>{f.location}</td>
                      <td><span className={`badge ${critical?"badge-red":low?"badge-amber":"badge-green"}`}>{critical?"Critical":low?"Low":"OK"}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {tab==="trims" && (
          <div className="card">
            <table>
              <thead><tr><th>Item ID</th><th>Name</th><th>Category</th><th>Supplier</th><th>Stock</th><th>Unit</th><th>Reorder</th><th>Value</th><th>Status</th></tr></thead>
              <tbody>
                {trims.map(t=>{
                  const low = t.stock<t.reorder;
                  return (
                    <tr key={t.id}>
                      <td><span style={{ fontFamily:"monospace", fontWeight:600, color:"#4F46E5", fontSize:12 }}>{t.id}</span></td>
                      <td style={{ fontWeight:500 }}>{t.name}</td>
                      <td><span className="badge badge-gray">{t.category}</span></td>
                      <td style={{ color:"#64748B" }}>{t.supplier}</td>
                      <td><span style={{ fontWeight:600, color:low?"#D97706":"#059669" }}>{fmtNum(t.stock)}</span></td>
                      <td style={{ color:"#64748B" }}>{t.unit}</td>
                      <td style={{ color:"#64748B" }}>{fmtNum(t.reorder)}</td>
                      <td>{fmtINR(t.value)}</td>
                      <td><span className={`badge ${low?"badge-amber":"badge-green"}`}>{low?"Low":"OK"}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
