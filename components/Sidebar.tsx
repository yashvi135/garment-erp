"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, ShoppingCart, Scissors, Package,
  ShieldCheck, Users, BarChart2, Calculator, Truck,
  Settings, Building2, Grid3x3
} from "lucide-react";

const nav = [
  { label: "Dashboard",     href: "/",               icon: LayoutDashboard },
  { label: "Orders",        href: "/orders",          icon: ShoppingCart },
  { label: "Production",    href: "/production",      icon: Scissors },
  { label: "SCS Matrix",    href: "/matrix",          icon: Grid3x3 },
  { label: "Inventory",     href: "/inventory",       icon: Package },
  { label: "Quality (AQL)", href: "/quality",         icon: ShieldCheck },
  { label: "CMT Costing",   href: "/costing",         icon: Calculator },
  { label: "Payroll",       href: "/payroll",         icon: Users },
  { label: "Suppliers",     href: "/suppliers",       icon: Truck },
  { label: "Analytics",     href: "/analytics",       icon: BarChart2 },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside
      style={{
        width: 240, minHeight: "100vh", background: "#fff",
        borderRight: "1px solid #E2E8F0", display: "flex",
        flexDirection: "column", flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid #F1F5F9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "#4F46E5", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>
            <Building2 size={18} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>FabricFlow</div>
            <div style={{ fontSize: 11, color: "#94A3B8" }}>ERP · Garment</div>
          </div>
        </div>
        <div style={{
          marginTop: 10, padding: "6px 10px",
          background: "#F8FAFC", borderRadius: 8,
          fontSize: 12, color: "#64748B",
        }}>
          Ahmedabad Garments Pvt. Ltd.
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 12px", flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#94A3B8", padding: "0 6px 6px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Main Menu
        </div>
        {nav.map(({ label, href, icon: Icon }) => {
          const active = path === href;
          return (
            <Link key={href} href={href} className={`sidebar-link${active ? " active" : ""}`}>
              <Icon size={16} style={{ flexShrink: 0 }} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "12px 12px", borderTop: "1px solid #F1F5F9" }}>
        <Link href="/settings" className={`sidebar-link${path === "/settings" ? " active" : ""}`}>
          <Settings size={16} /> Settings
        </Link>
        <div style={{ padding: "8px 14px", fontSize: 11, color: "#94A3B8" }}>
          FabricFlow ERP v1.0<br />© 2026 Ahmedabad Garments
        </div>
      </div>
    </aside>
  );
}
