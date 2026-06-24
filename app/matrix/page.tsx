"use client";
import Topbar from "@/components/Topbar";
import { scsMatrix, styles } from "@/app/lib/data";
import { fmtNum } from "@/app/lib/utils";
import { useState } from "react";

export default function Matrix() {
  const [selectedStyle, setSelectedStyle] = useState("ST-201");
  const style = styles.find(s => s.id === selectedStyle);
  const matrix = scsMatrix[selectedStyle];
  if (!matrix) return null;
  const { colors, sizes, stock } = matrix;
  const grandTotal = stock.flat().reduce((a,b)=>a+b,0);
  const skuCount = colors.length * sizes.length;
  const stockOk = stock.flat().filter(v=>v>=500).length;
  const stockLow = stock.flat().filter(v=>v>=100&&v<500).length;
  const stockOut = stock.flat().filter(v=>v<100).length;
  const sizeRatio = sizes.map((_,si)=>{
    const colTotal = stock.map(row=>row[si]).reduce((a,b)=>a+b,0);
    return { size:sizes[si], pct:Math.round(colTotal/grandTotal*100), total:colTotal };
  });
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Style-Color-Size Matrix" sub="Inventory allocation by SKU" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        {/* Style selector */}
        <div className="card" style={{ padding:"16px 20px", marginBottom:16, display:"flex", gap:16, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ fontSize:14, fontWeight:600, color:"#374151" }}>Select style:</div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {styles.map(s=>(
              <button key={s.id} onClick={()=>setSelectedStyle(s.id)}
                style={{ padding:"7px 14px", borderRadius:8, fontSize:13, fontWeight:500, cursor:"pointer",
                  background: selectedStyle===s.id?"#4F46E5":"#F8FAFC",
                  color: selectedStyle===s.id?"#fff":"#374151",
                  border: selectedStyle===s.id?"none":"1px solid #E2E8F0" }}>
                {s.id} — {s.name}
              </button>
            ))}
          </div>
        </div>

        {/* Style details & KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:16 }}>
          {[
            { label:"Total SKUs", value:skuCount, sub:`${colors.length} colors × ${sizes.length} sizes`, color:"#4F46E5" },
            { label:"Total stock", value:fmtNum(grandTotal), sub:"All colors & sizes", color:"#059669" },
            { label:"Low stock cells", value:stockLow, sub:"100–499 pcs", color:"#D97706" },
            { label:"Stockout cells", value:stockOut, sub:"Below 100 pcs", color:"#DC2626" },
          ].map(({label,value,sub,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:26, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
              <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16 }}>
          {/* Matrix grid */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontWeight:600, fontSize:14 }}>Inventory matrix — {style?.name} ({selectedStyle})</div>
              <div style={{ display:"flex", gap:10, fontSize:12 }}>
                {[{c:"#DCFCE7",t:"#166534",l:"OK ≥500"},{c:"#FEF3C7",t:"#92400E",l:"Low 100-499"},{c:"#FEE2E2",t:"#991B1B",l:"Out <100"}].map(x=>(
                  <span key={x.l} style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <span style={{ width:10, height:10, borderRadius:2, background:x.c, border:`1px solid ${x.t}22`, display:"inline-block" }} />
                    <span style={{ color:"#64748B" }}>{x.l}</span>
                  </span>
                ))}
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ fontSize:13 }}>
                <thead>
                  <tr>
                    <th style={{ background:"#F8FAFC", padding:"10px 16px", fontWeight:600, fontSize:12, color:"#64748B", border:"1px solid #E2E8F0" }}>Colour ↓ / Size →</th>
                    {sizes.map(sz=><th key={sz} style={{ background:"#F8FAFC", padding:"10px 14px", fontWeight:600, fontSize:12, color:"#64748B", border:"1px solid #E2E8F0", textAlign:"center" }}>{sz}</th>)}
                    <th style={{ background:"#F8FAFC", padding:"10px 14px", fontWeight:600, fontSize:12, color:"#64748B", border:"1px solid #E2E8F0", textAlign:"center" }}>Row total</th>
                  </tr>
                </thead>
                <tbody>
                  {colors.map((color,ci)=>{
                    const rowTotal = stock[ci].reduce((a,b)=>a+b,0);
                    return (
                      <tr key={color}>
                        <td style={{ padding:"10px 16px", fontWeight:600, color:"#374151", border:"1px solid #E2E8F0", background:"#F8FAFC" }}>{color}</td>
                        {stock[ci].map((v,si)=>{
                          const bg = v>=500?"#DCFCE7":v>=100?"#FEF3C7":"#FEE2E2";
                          const tc = v>=500?"#166534":v>=100?"#92400E":"#991B1B";
                          return <td key={si} style={{ padding:"10px 14px", textAlign:"center", border:"1px solid #E2E8F0", background:bg, color:tc, fontWeight:600 }}>{fmtNum(v)}</td>;
                        })}
                        <td style={{ padding:"10px 14px", textAlign:"center", border:"1px solid #E2E8F0", fontWeight:700, color:"#0F172A" }}>{fmtNum(rowTotal)}</td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td style={{ padding:"10px 16px", fontWeight:700, color:"#0F172A", border:"1px solid #E2E8F0", background:"#F8FAFC" }}>Col total</td>
                    {sizes.map((_,si)=>{
                      const colTotal = stock.map(row=>row[si]).reduce((a,b)=>a+b,0);
                      return <td key={si} style={{ padding:"10px 14px", textAlign:"center", border:"1px solid #E2E8F0", fontWeight:700, color:"#0F172A", background:"#F8FAFC" }}>{fmtNum(colTotal)}</td>;
                    })}
                    <td style={{ padding:"10px 14px", textAlign:"center", border:"1px solid #E2E8F0", fontWeight:700, color:"#4F46E5", background:"#EDE9FE" }}>{fmtNum(grandTotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Size ratio & style info */}
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div className="card" style={{ padding:20 }}>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:14 }}>Size ratio</div>
              {sizeRatio.map(s=>(
                <div key={s.size} style={{ marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
                    <span style={{ color:"#374151", fontWeight:500 }}>{s.size}</span>
                    <span style={{ color:"#4F46E5", fontWeight:600 }}>{s.pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width:`${s.pct}%`, background:"#4F46E5" }} />
                  </div>
                  <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{fmtNum(s.total)} pcs</div>
                </div>
              ))}
            </div>
            {style && (
              <div className="card" style={{ padding:20 }}>
                <div style={{ fontWeight:600, fontSize:14, marginBottom:14 }}>Style details</div>
                {[
                  ["Style ID", style.id],["Category", style.category],
                  ["Season", style.season],["Fabric", style.fabType],
                  ["GSM", `${style.gsm} g/m²`],["SAM", `${style.samMin} min`],
                  ["FOB price", `₹${style.fob}`],["Consumption", `${style.fabCons} m/pc`],
                ].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #F1F5F9", fontSize:13 }}>
                    <span style={{ color:"#64748B" }}>{k}</span>
                    <span style={{ fontWeight:500, color:"#0F172A" }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
