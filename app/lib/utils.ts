export function fmtINR(val: number): string {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
}

export function fmtNum(val: number): string {
  return val.toLocaleString("en-IN");
}

export function pct(a: number, b: number): number {
  if (b === 0) return 0;
  return Math.round((a / b) * 100);
}

export function stageColor(stage: string): string {
  const map: Record<string, string> = {
    Cutting: "badge-blue",
    Sewing: "badge-purple",
    Finishing: "badge-teal",
    QC: "badge-amber",
    Packing: "badge-amber",
    Dispatched: "badge-green",
  };
  return map[stage] ?? "badge-gray";
}

export function getAQLRow(lotSize: number, aqlLevel: string, aqlTable: Record<string, { ranges: { min:number; max:number; n:number; ac:number; re:number }[] }>) {
  const tbl = aqlTable[aqlLevel]?.ranges ?? [];
  return tbl.find(r => lotSize >= r.min && lotSize <= r.max) ?? tbl[tbl.length - 1];
}

export function calcCMTCost(params: {
  fabPrice: number; fabCons: number; wastage: number;
  samMin: number; labRate: number; efficiency: number;
  trims: number; overhead: number;
}) {
  const { fabPrice, fabCons, wastage, samMin, labRate, efficiency, trims, overhead } = params;
  const fabCost = fabPrice * fabCons * (1 + wastage / 100);
  const labCost = (samMin / 60) * labRate * (100 / efficiency);
  const trimCost = trims;
  const total = fabCost + labCost + trimCost + overhead;
  return { fabCost, labCost, trimCost, overhead, total };
}

export function calcOperatorPay(op: {
  pcsDay: number; baseRate: number; skill: string;
  qualityScore: number; otHrs: number; workDays: number;
}) {
  const skillMultiplier = op.skill === "A" ? 1.2 : op.skill === "B" ? 1.0 : 0.85;
  const totalPcs = op.pcsDay * op.workDays;
  const basePay = totalPcs * op.baseRate;
  const skillBonus = basePay * (skillMultiplier - 1);
  const qualBonus = op.qualityScore >= 98 ? basePay * 0.05
    : op.qualityScore >= 95 ? basePay * 0.02
    : op.qualityScore < 90 ? -basePay * 0.03 : 0;
  const otRate = (op.baseRate * op.pcsDay) / 8 * 1.5;
  const otPay = op.otHrs * otRate;
  const net = basePay + skillBonus + qualBonus + otPay;
  return { basePay, skillBonus, qualBonus, otPay, net, skillMultiplier, totalPcs };
}
