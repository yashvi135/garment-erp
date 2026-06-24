"use client";
import Topbar from "@/components/Topbar";
import { company } from "@/app/lib/data";

export default function Settings() {
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <Topbar title="Settings" sub="Company profile & ERP configuration" />
      <div style={{ flex:1, overflowY:"auto", padding:24 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div className="card" style={{ padding:24 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:16 }}>Company profile</div>
            {[
              ["Company name", company.name], ["ERP name", company.tagline],
              ["Location", company.location], ["Total machines", company.machines],
              ["Total workers", company.workers], ["Financial year", "April–March"],
              ["Base currency", "INR (₹)"], ["GST number", "24AABCA1234Z1Z1"],
            ].map(([k,v])=>(
              <div key={String(k)} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #F8FAFC", fontSize:14 }}>
                <span style={{ color:"#64748B" }}>{k}</span>
                <span style={{ fontWeight:500, color:"#0F172A" }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding:24 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:16 }}>ERP modules active</div>
            {[
              ["Dashboard & Analytics","Active"],["Order Management","Active"],
              ["Production Planning","Active"],["SCS Matrix","Active"],
              ["Fabric & Trims Inventory","Active"],["Quality Management (AQL)","Active"],
              ["CMT Costing Engine","Active"],["HR & Payroll","Active"],
              ["Supplier Management","Active"],["PLM Integration","Coming soon"],
              ["EDI Integration","Coming soon"],["Mobile App","Coming soon"],
            ].map(([mod,status])=>(
              <div key={String(mod)} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid #F8FAFC", fontSize:14 }}>
                <span style={{ color:"#374151" }}>{mod}</span>
                <span className={`badge ${status==="Active"?"badge-green":"badge-gray"}`}>{status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding:24, marginTop:16 }}>
          <div style={{ fontWeight:600, fontSize:15, marginBottom:4 }}>About FabricFlow ERP</div>
          <p style={{ fontSize:14, color:"#64748B", lineHeight:1.7 }}>
            Built from the Garment ERP Business Requirements Document (BRD) · Version 1.0 · June 2026<br/>
            Modules: Dashboard · Orders · Production · SCS Matrix · Inventory · Quality (AQL) · CMT Costing · Payroll · Suppliers · Analytics<br/>
            Designed for garment manufacturers in India. Supports CMT, FOB & Brand business models.
          </p>
        </div>
      </div>
    </div>
  );
}
