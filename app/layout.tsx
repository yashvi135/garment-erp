import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "FabricFlow ERP — Ahmedabad Garments",
  description: "Full-fledge Garment ERP built on BRD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", background: "#F8FAFC" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
