export const company = {
  name: "Ahmedabad Garments Pvt. Ltd.",
  tagline: "FabricFlow ERP",
  location: "Ahmedabad, Gujarat",
  machines: 120,
  workers: 480,
};

export const orders = [
  { id:"PO-2601", buyer:"H&M", style:"ST-201 Formal Shirt", category:"Shirt", qty:12000, completed:9800, stage:"Sewing", due:"2026-06-28", value:456000, priority:"High" },
  { id:"PO-2602", buyer:"Zara", style:"ST-304 Ladies Dress", category:"Dress", qty:8500, completed:8500, stage:"Packing", due:"2026-06-25", value:382500, priority:"Normal" },
  { id:"PO-2603", buyer:"Myntra", style:"ST-112 Kids T-Shirt", category:"T-Shirt", qty:15000, completed:6200, stage:"Cutting", due:"2026-07-05", value:270000, priority:"Normal" },
  { id:"PO-2604", buyer:"H&M", style:"ST-340 Polo Shirt", category:"Shirt", qty:10000, completed:10000, stage:"Dispatched", due:"2026-06-22", value:380000, priority:"Normal" },
  { id:"PO-2605", buyer:"M&S", style:"ST-205 Chino Trouser", category:"Trouser", qty:6000, completed:2100, stage:"Sewing", due:"2026-07-10", value:420000, priority:"High" },
  { id:"PO-2606", buyer:"Myntra", style:"ST-118 Casual Kurta", category:"Kurta", qty:9000, completed:4500, stage:"Finishing", due:"2026-07-08", value:198000, priority:"Normal" },
  { id:"PO-2607", buyer:"Zara", style:"ST-220 Denim Jacket", category:"Jacket", qty:3500, completed:700, stage:"Cutting", due:"2026-07-20", value:542500, priority:"Low" },
  { id:"PO-2608", buyer:"Lifestyle", style:"ST-315 Linen Shirt", category:"Shirt", qty:5000, completed:5000, stage:"Dispatched", due:"2026-06-20", value:225000, priority:"Normal" },
];

export const buyers = [
  { name:"H&M", country:"Sweden", currency:"SEK", contact:"Anna Berg", email:"anna.berg@hm.com", orders:8, ytdValue:2840000 },
  { name:"Zara", country:"Spain", currency:"EUR", contact:"Carlos Ruiz", email:"c.ruiz@inditex.com", orders:6, ytdValue:2210000 },
  { name:"Myntra", country:"India", currency:"INR", contact:"Priya Sharma", email:"priya@myntra.com", orders:5, ytdValue:1380000 },
  { name:"M&S", country:"UK", currency:"GBP", contact:"James Powell", email:"j.powell@marksandspencer.com", orders:4, ytdValue:1920000 },
  { name:"Lifestyle", country:"India", currency:"INR", contact:"Rajesh Mehta", email:"r.mehta@lifestyle.in", orders:3, ytdValue:890000 },
];

export const styles = [
  { id:"ST-201", name:"Formal Shirt", category:"Shirt", season:"SS26", fabType:"100% Cotton Poplin", gsm:120, colors:["White","Blue","Khaki"], sizes:["S","M","L","XL","XXL"], samMin:22, fabCons:1.8, fabPrice:85, trims:28, fob:380 },
  { id:"ST-304", name:"Ladies Dress", category:"Dress", season:"SS26", fabType:"Poly Crepe", gsm:110, colors:["Black","Red","Navy"], sizes:["XS","S","M","L","XL"], samMin:35, fabCons:2.4, fabPrice:72, trims:42, fob:520 },
  { id:"ST-112", name:"Kids T-Shirt", category:"T-Shirt", season:"AW26", fabType:"100% Cotton Jersey", gsm:160, colors:["Yellow","Green","Pink"], sizes:["2Y","4Y","6Y","8Y","10Y"], samMin:14, fabCons:0.9, fabPrice:68, trims:18, fob:180 },
  { id:"ST-340", name:"Polo Shirt", category:"Shirt", season:"SS26", fabType:"Cotton Pique", gsm:220, colors:["White","Navy","Red"], sizes:["S","M","L","XL","XXL"], samMin:18, fabCons:1.4, fabPrice:92, trims:24, fob:320 },
  { id:"ST-205", name:"Chino Trouser", category:"Trouser", season:"AW26", fabType:"Cotton Twill", gsm:240, colors:["Beige","Olive","Grey"], sizes:["28","30","32","34","36"], samMin:38, fabCons:1.6, fabPrice:95, trims:55, fob:700 },
];

export const fabric = [
  { id:"FAB-001", name:"Cotton Poplin 120GSM", supplier:"Arvind Mills", gsm:120, width:58, dyeLot:"DL-4421", stock:4200, unit:"m", reorder:1000, value:357000, location:"Rack A1" },
  { id:"FAB-002", name:"Poly Crepe 110GSM", supplier:"Raymond Ltd", gsm:110, width:60, dyeLot:"DL-4422", stock:320, unit:"m", reorder:500, value:23040, location:"Rack A2" },
  { id:"FAB-003", name:"Cotton Jersey 160GSM", supplier:"Welspun India", gsm:160, width:60, dyeLot:"DL-4423", stock:2800, unit:"m", reorder:800, value:190400, location:"Rack B1" },
  { id:"FAB-004", name:"Cotton Pique 220GSM", supplier:"Arvind Mills", gsm:220, width:58, dyeLot:"DL-4424", stock:1650, unit:"m", reorder:600, value:151800, location:"Rack B2" },
  { id:"FAB-005", name:"Cotton Twill 240GSM", supplier:"KPR Mill", gsm:240, width:56, dyeLot:"DL-4425", stock:80, unit:"m", reorder:400, value:7600, location:"Rack C1" },
  { id:"FAB-006", name:"Linen Blend 180GSM", supplier:"Sutlej Textiles", gsm:180, width:58, dyeLot:"DL-4426", stock:940, unit:"m", reorder:300, value:80840, location:"Rack C2" },
];

export const trims = [
  { id:"TR-001", name:"Shirt Buttons 12mm", category:"Button", supplier:"YKK India", stock:48000, unit:"pcs", reorder:10000, value:14400 },
  { id:"TR-002", name:"Zipper 22cm Nylon", category:"Zipper", supplier:"YKK India", stock:3200, unit:"pcs", reorder:1000, value:28800 },
  { id:"TR-003", name:"Main Label Woven", category:"Label", supplier:"Supertech Labels", stock:22000, unit:"pcs", reorder:5000, value:8800 },
  { id:"TR-004", name:"Care Label Satin", category:"Label", supplier:"Supertech Labels", stock:18500, unit:"pcs", reorder:5000, value:5550 },
  { id:"TR-005", name:"Polyester Thread 5000m", category:"Thread", supplier:"Coats India", stock:120, unit:"cones", reorder:50, value:21600 },
  { id:"TR-006", name:"Interning Non-woven", category:"Interlining", supplier:"Freudenberg India", stock:650, unit:"m", reorder:200, value:16250 },
];

export const qcInspections = [
  { id:"QC-101", orderId:"PO-2601", style:"ST-201 Formal Shirt", date:"2026-06-22", inspector:"Ramesh K.", lotSize:1200, sampleSize:80, defects:{ stitchSkip:2, measurement:1, shade:0, fabric:1, trims:0, soiling:0 }, aql:"2.5", result:"PASS" },
  { id:"QC-102", orderId:"PO-2602", style:"ST-304 Ladies Dress", date:"2026-06-21", inspector:"Sunita P.", lotSize:2000, sampleSize:125, defects:{ stitchSkip:5, measurement:3, shade:2, fabric:1, trims:2, soiling:1 }, aql:"2.5", result:"FAIL" },
  { id:"QC-103", orderId:"PO-2603", style:"ST-112 Kids T-Shirt", date:"2026-06-20", inspector:"Ramesh K.", lotSize:3000, sampleSize:125, defects:{ stitchSkip:3, measurement:1, shade:0, fabric:0, trims:1, soiling:0 }, aql:"2.5", result:"PASS" },
  { id:"QC-104", orderId:"PO-2605", style:"ST-205 Chino Trouser", date:"2026-06-23", inspector:"Meera S.", lotSize:800, sampleSize:80, defects:{ stitchSkip:1, measurement:0, shade:0, fabric:2, trims:0, soiling:0 }, aql:"4.0", result:"PASS" },
];

export const operators = [
  { id:"OP-001", name:"Ravi Sharma", dept:"Sewing", line:"Line A", skill:"A", operation:"Collar Attach", samMin:22, pcsDay:340, qualityScore:97, otHrs:8, baseRate:1.8, workDays:26, attendance:100 },
  { id:"OP-002", name:"Sunita Bai", dept:"Sewing", line:"Line A", skill:"B", operation:"Side Seam", samMin:18, pcsDay:285, qualityScore:94, otHrs:4, baseRate:1.5, workDays:25, attendance:96 },
  { id:"OP-003", name:"Mohammed Ali", dept:"Sewing", line:"Line B", skill:"A", operation:"Sleeve Set", samMin:30, pcsDay:210, qualityScore:98, otHrs:12, baseRate:2.2, workDays:26, attendance:100 },
  { id:"OP-004", name:"Priya Verma", dept:"Finishing", line:"Line C", skill:"C", operation:"Button Hole", samMin:15, pcsDay:390, qualityScore:89, otHrs:0, baseRate:1.2, workDays:24, attendance:92 },
  { id:"OP-005", name:"Deepak Rao", dept:"Sewing", line:"Line B", skill:"B", operation:"Hem Stitch", samMin:12, pcsDay:440, qualityScore:95, otHrs:6, baseRate:1.3, workDays:26, attendance:100 },
];

export const scsMatrix: Record<string, { colors: string[]; sizes: string[]; stock: number[][] }> = {
  "ST-201": { colors:["White","Blue","Khaki"], sizes:["S","M","L","XL","XXL"], stock:[[820,1050,1240,980,410],[620,840,920,680,290],[480,650,780,520,210]] },
  "ST-304": { colors:["Black","Red","Navy"], sizes:["XS","S","M","L","XL"], stock:[[380,620,840,560,220],[80,320,580,390,140],[450,610,780,520,210]] },
  "ST-112": { colors:["Yellow","Green","Pink"], sizes:["2Y","4Y","6Y","8Y","10Y"], stock:[[1200,980,840,620,410],[900,760,580,420,280],[1100,890,720,540,320]] },
  "ST-340": { colors:["White","Navy","Red"], sizes:["S","M","L","XL","XXL"], stock:[[560,820,940,720,280],[420,680,820,590,220],[60,280,440,310,90]] },
  "ST-205": { colors:["Beige","Olive","Grey"], sizes:["28","30","32","34","36"], stock:[[380,620,780,540,290],[290,480,620,410,180],[60,180,320,240,80]] },
};

export const lineEfficiency = [
  { line:"Line A", target:80, actual:82, workers:48, output:3840, style:"ST-201" },
  { line:"Line B", target:80, actual:74, workers:52, output:3848, style:"ST-205" },
  { line:"Line C", target:80, actual:69, workers:44, output:3036, style:"ST-304" },
  { line:"Line D", target:80, actual:58, workers:40, output:2320, style:"ST-112" },
];

export const monthlyRevenue = [
  { month:"Jan", revenue:38.2, orders:8 },
  { month:"Feb", revenue:42.1, orders:9 },
  { month:"Mar", revenue:51.4, orders:11 },
  { month:"Apr", revenue:48.8, orders:10 },
  { month:"May", revenue:55.3, orders:12 },
  { month:"Jun", revenue:62.7, orders:13 },
];

export const efficiencyTrend = [
  { month:"Jan", eff:65 },{ month:"Feb", eff:68 },{ month:"Mar", eff:71 },
  { month:"Apr", eff:69 },{ month:"May", eff:75 },{ month:"Jun", eff:73 },
];

export const suppliers = [
  { id:"SUP-001", name:"Arvind Mills", type:"Fabric", country:"India", city:"Ahmedabad", contact:"Vikram Shah", rating:4.8, onTime:96, quality:98, activePos:3 },
  { id:"SUP-002", name:"YKK India", type:"Trims", country:"India", city:"Mumbai", contact:"Suresh Nair", rating:4.9, onTime:99, quality:99, activePos:2 },
  { id:"SUP-003", name:"Raymond Ltd", type:"Fabric", country:"India", city:"Thane", contact:"Anand Joshi", rating:4.5, onTime:88, quality:94, activePos:2 },
  { id:"SUP-004", name:"KPR Mill", type:"Fabric", country:"India", city:"Coimbatore", contact:"P. Krishnan", rating:4.3, onTime:84, quality:92, activePos:1 },
  { id:"SUP-005", name:"Supertech Labels", type:"Labels", country:"India", city:"Delhi", contact:"Amit Gupta", rating:4.6, onTime:94, quality:97, activePos:2 },
];

export const aqlTable: Record<string, { ranges: { min:number; max:number; n:number; ac:number; re:number }[] }> = {
  "1.0": { ranges:[{min:0,max:150,n:32,ac:0,re:1},{min:151,max:1200,n:80,ac:1,re:2},{min:1201,max:10000,n:200,ac:3,re:4},{min:10001,max:99999,n:500,ac:7,re:8}] },
  "2.5": { ranges:[{min:0,max:150,n:32,ac:1,re:2},{min:151,max:1200,n:80,ac:3,re:4},{min:1201,max:10000,n:125,ac:7,re:8},{min:10001,max:99999,n:315,ac:14,re:15}] },
  "4.0": { ranges:[{min:0,max:150,n:20,ac:1,re:2},{min:151,max:1200,n:50,ac:3,re:4},{min:1201,max:10000,n:80,ac:7,re:8},{min:10001,max:99999,n:200,ac:14,re:15}] },
};
