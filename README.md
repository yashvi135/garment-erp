# FabricFlow ERP — Garment Manufacturing ERP

Full-fledge Garment ERP built from the BRD for Ahmedabad Garments Pvt. Ltd.

## Modules
- Dashboard `/` — KPIs, order book, line efficiency, revenue charts
- Orders `/orders` — Full order management with filters
- Production `/production` — Kanban board, line efficiency, WIP tracker
- SCS Matrix `/matrix` — Style-Color-Size inventory grid
- Inventory `/inventory` — Fabric & trims stock with reorder alerts
- Quality `/quality` — AQL calculator, DHU, defect Pareto
- Costing `/costing` — CMT cost calculator with margin analysis
- Payroll `/payroll` — Piece-rate payroll with skill multipliers
- Suppliers `/suppliers` — Supplier scorecard
- Analytics `/analytics` — Revenue trends, buyer BI
- Settings `/settings` — Company profile

## Deploy to Vercel

### Option 1 — CLI
```bash
npm i -g vercel && vercel --prod
```

### Option 2 — GitHub
1. Push to GitHub repo
2. Import at vercel.com → Deploy (zero config)

## Local Dev
```bash
npm install && npm run dev
```

Edit `app/lib/data.ts` to customise all company data, orders, buyers.
