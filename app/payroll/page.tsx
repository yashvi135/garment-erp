"use client";
import Topbar from "@/components/Topbar";
import { operators } from "@/app/lib/data";
import { calcOperatorPay, fmtINR } from "@/app/lib/utils";
import { useState } from "react";

export default function Payroll() {
  const [selected, setSelected] = useState(operators[0]);
  const [pcsDay, setPcsDay] = useState(selected.pcsDay);
  const [baseRate, setBaseRate] = useState(selected.baseRate);
  const [qualityScore, setQualityScore] = useState(selected.qualityScore);
  const [otHrs, setOtHrs] = useState(selected.otHrs);
  const [workDays, setWorkDays] = useState(selected.workDays);

  const handleSelect = (op: typeof operators[0]) => {
    setSelected(op); setPcsDay(op.pcsDay); setBaseRate(op.baseRate);
    setQualityScore(op.qualityScore); setOtHrs(op.otHrs); setWorkDays(op.workDays);
  };

  const pay = calcOperatorPay({ pcsDay, baseRate, skill:selected.skill, qualityScore, otHrs, workDays });
  const eff = Math.round(pcsDay/(480/selected.samMin)*100);

  const totalPayroll = operators.reduce((s,op)=>{
    const p = calcOperatorPay({ pcsDay:op.pcsDay, baseRate:op.baseRate, skill:op.skill, qualityScore:op.qualityScore, otHrs:op.otHrs, workDays:op.workDays });
    return s + p.net;
  }, 0);

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Payroll — Piece Rate" sub="Operator earnings with skill multipliers & quality bonuses" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20 }}>
          {[
            { label:"Total operators", value:operators.length, color:"#4F46E5" },
            { label:"Total payroll (June)", value:fmtINR(totalPayroll), color:"#059669" },
            { label:"Avg efficiency", value:`${Math.round(operators.reduce((s,o)=>s+Math.round(o.pcsDay/(480/o.samMin)*100),0)/operators.length)}%`, color:"#0891B2" },
            { label:"Avg quality score", value:`${Math.round(operators.reduce((s,o)=>s+o.qualityScore,0)/operators.length)}%`, color:"#D97706" },
          ].map(({label,value,color})=>(
            <div key={label} className="stat-card">
              <div style={{ fontSize:24, fontWeight:700, color, marginBottom:3 }}>{value}</div>
              <div style={{ fontSize:12, color:"#64748B" }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:16 }}>
          {/* Operator list */}
          <div className="card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid #F1F5F9", fontWeight:600, fontSize:14 }}>Operator list</div>
            {operators.map(op=>{
              const p = calcOperatorPay({ pcsDay:op.pcsDay, baseRate:op.baseRate, skill:op.skill, qualityScore:op.qualityScore, otHrs:op.otHrs, workDays:op.workDays });
              const isSelected = selected.id===op.id;
              return (
                <div key={op.id} onClick={()=>handleSelect(op)} style={{
                  padding:"14px 20px", cursor:"pointer", borderBottom:"1px solid #F1F5F9",
                  background: isSelected?"#F5F3FF":"transparent",
                  borderLeft: isSelected?"3px solid #4F46E5":"3px solid transparent",
                }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div>
                      <div style={{ fontSize:14, fontWeight:600, color:"#0F172A" }}>{op.name}</div>
                      <div style={{ fontSize:12, color:"#64748B", marginTop:2 }}>{op.dept} · {op.line} · {op.operation}</div>
                      <div style={{ display:"flex", gap:6, marginTop:5 }}>
                        <span className={`badge ${op.skill==="A"?"badge-green":op.skill==="B"?"badge-blue":"badge-amber"}`}>Skill {op.skill}</span>
                        <span className="badge badge-gray">{op.qualityScore}% quality</span>
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:16, fontWeight:700, color:"#059669" }}>{fmtINR(p.net)}</div>
                      <div style={{ fontSize:11, color:"#94A3B8" }}>net / month</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Calculator */}
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div className="card" style={{ padding:20 }}>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:14 }}>Payroll calculator — {selected.name}</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                {[
                  { label:"Pieces / day", val:pcsDay, set:setPcsDay, step:10 },
                  { label:"Base rate (₹/pc)", val:baseRate, set:setBaseRate, step:0.1 },
                  { label:"Quality score %", val:qualityScore, set:setQualityScore, step:1, max:100 },
                  { label:"Overtime hrs", val:otHrs, set:setOtHrs, step:1 },
                  { label:"Working days", val:workDays, set:setWorkDays, step:1, max:31 },
                ].map(({label,val,set,step,max})=>(
                  <div key={label}>
                    <label style={{ fontSize:12, color:"#64748B", display:"block", marginBottom:4 }}>{label}</label>
                    <input type="number" value={val} min={0} max={max} step={step} onChange={e=>set(parseFloat(e.target.value)||0)} />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize:12, color:"#64748B", display:"block", marginBottom:4 }}>SAM (min)</label>
                  <input value={`${selected.samMin} min`} disabled style={{ background:"#F8FAFC", color:"#94A3B8" }} />
                </div>
              </div>
              <div style={{ background:"#F8FAFC", borderRadius:8, padding:"10px 14px", marginBottom:12, display:"flex", gap:16, fontSize:13 }}>
                <span style={{ color:"#64748B" }}>Total pieces: <b style={{ color:"#0F172A" }}>{(pcsDay*workDays).toLocaleString()}</b></span>
                <span style={{ color:"#64748B" }}>Efficiency: <b style={{ color: eff>=80?"#059669":eff>=65?"#D97706":"#DC2626" }}>{eff}%</b></span>
                <span style={{ color:"#64748B" }}>Skill: <b style={{ color:"#4F46E5" }}>{pay.skillMultiplier}×</b></span>
              </div>
              {[
                { label:"Base piece-rate earnings", value:pay.basePay, sign:"" },
                { label:`Skill bonus (${selected.skill}-grade ${pay.skillMultiplier}×)`, value:pay.skillBonus, sign:"+" },
                { label:`Quality ${pay.qualBonus>=0?"bonus":"penalty"} (${qualityScore}% score)`, value:pay.qualBonus, sign: pay.qualBonus>=0?"+":"-" },
                { label:`Overtime pay (${otHrs} hrs)`, value:pay.otPay, sign:"+" },
              ].map(({label,value,sign})=>(
                <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #F1F5F9", fontSize:13 }}>
                  <span style={{ color:"#374151" }}>{label}</span>
                  <span style={{ fontWeight:600, color: sign==="-"?"#DC2626":"#0F172A" }}>{sign}₹{Math.abs(Math.round(value)).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ background:"#D1FAE5", borderRadius:10, padding:"16px 20px", marginTop:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:14, fontWeight:600, color:"#065F46" }}>Net monthly pay</span>
                <span style={{ fontSize:26, fontWeight:800, color:"#059669" }}>₹{Math.round(pay.net).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* All operators table */}
        <div className="card" style={{ marginTop:16 }}>
          <div style={{ padding:"14px 20px", borderBottom:"1px solid #F1F5F9", fontWeight:600, fontSize:14 }}>Full payroll register — June 2026</div>
          <table>
            <thead><tr><th>Operator</th><th>Dept</th><th>Line</th><th>Operation</th><th>Skill</th><th>SAM</th><th>Pcs/Day</th><th>Quality %</th><th>OT Hrs</th><th>Net Pay</th></tr></thead>
            <tbody>
              {operators.map(op=>{
                const p = calcOperatorPay({ pcsDay:op.pcsDay, baseRate:op.baseRate, skill:op.skill, qualityScore:op.qualityScore, otHrs:op.otHrs, workDays:op.workDays });
                return (
                  <tr key={op.id}>
                    <td><span style={{ fontWeight:600 }}>{op.name}</span></td>
                    <td>{op.dept}</td>
                    <td>{op.line}</td>
                    <td style={{ color:"#64748B" }}>{op.operation}</td>
                    <td><span className={`badge ${op.skill==="A"?"badge-green":op.skill==="B"?"badge-blue":"badge-amber"}`}>{op.skill}</span></td>
                    <td>{op.samMin} min</td>
                    <td>{op.pcsDay.toLocaleString()}</td>
                    <td><span style={{ color:op.qualityScore>=95?"#059669":op.qualityScore>=90?"#D97706":"#DC2626", fontWeight:600 }}>{op.qualityScore}%</span></td>
                    <td>{op.otHrs}h</td>
                    <td><span style={{ fontWeight:700, color:"#059669" }}>₹{Math.round(p.net).toLocaleString()}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
