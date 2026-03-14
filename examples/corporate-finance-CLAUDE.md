# Corporate Finance Team Setup

This file configures Claude Code for a corporate finance team covering FP&A, budgeting, treasury, and controlling.

## Team Focus

- Financial planning and analysis (FP&A)
- Annual budgeting and rolling forecasts
- Treasury and cash flow management
- Controlling and cost analysis (including German BWL methods)
- Variance analysis and performance reporting
- Working capital optimization

## Key Commands

```
/budget-forecast type:annual horizon:2027 method:driver-based
```
Build a driver-based annual budget with revenue, cost, and working capital assumptions. Includes monthly phasing and departmental breakdowns.

```
/variance-analysis period:Q4-2025 vs:budget
```
Perform budget-vs-actual variance analysis with root cause identification, bridge charts, and management commentary framework.

```
/cash-flow type:13-week company:"Holding GmbH"
```
Build a 13-week rolling cash flow forecast with receipts, disbursements, and liquidity position. Flag potential cash shortfalls.

```
/cost-analysis type:deckungsbeitrag products:all
```
Run a contribution margin (Deckungsbeitragsrechnung) analysis across product lines. Identify products below break-even and recommend pricing or discontinuation actions.

## Recommended Agents

- **fpa-analyst** — Budgeting, forecasting, variance analysis, and scenario planning
- **controller** — Cost accounting, KPI systems, and performance management
- **corporate-treasurer** — Cash management, working capital, and funding strategy
- **cfo-advisor** — Strategic financial decisions, capital allocation, and board reporting

## Typical Workflow

1. `/budget-forecast` — Develop the annual plan with key business drivers
2. `/scenario-plan` — Model base, upside, and downside scenarios
3. Monthly: `/variance-analysis` — Track actual vs budget with root causes
4. Weekly: `/cash-flow` — Monitor liquidity and update the rolling cash forecast
5. Quarterly: `/ratio-analysis` — Benchmark financial KPIs against targets and peers
6. As needed: `/cost-analysis` — Deep-dive into cost drivers and margin optimization

## Standards

- IFRS or HGB depending on entity reporting requirements
- Kostenrechnung methods (BAB, Deckungsbeitragsrechnung) for German entities
- All variances decomposed into volume, price, mix, and efficiency components
- Cash flow forecasts reconciled to actual bank balances weekly
- Budget assumptions documented with clear ownership per line item
