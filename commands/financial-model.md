---
description: Build a structured financial model with projections, assumptions, and outputs
agent: fpa-analyst
secondary_agent: investment-banker
arguments:
  - name: company
    description: Company or business unit name
    required: true
  - name: type
    description: Model type (three-statement, operating, revenue, unit-economics)
    default: three-statement
  - name: periods
    description: Number of projection years
    default: "5"
  - name: currency
    description: Output currency
    default: USD
---

# /financial-model — Build a Financial Model

## What This Command Does

Constructs a structured financial model with clearly separated assumptions, drivers, calculations, and outputs. Supports three-statement models (Income Statement, Balance Sheet, Cash Flow), operating models, revenue build-ups, and unit economics models. Every formula and linkage is made explicit.

## When to Use

- Annual budgeting and long-range planning
- M&A transaction modeling
- Business case development for new initiatives
- Fundraising preparation (startup or growth stage)
- Board reporting and strategic planning
- Restructuring and turnaround analysis

## How It Works

1. **Assumptions Module**: Defines all input assumptions in one place — revenue growth, margins, capex intensity, working capital days, tax rates, depreciation schedules
2. **Revenue Build-Up**: Breaks revenue into segments, products, or geographies with individual drivers (volume × price, subscribers × ARPU, etc.)
3. **Cost Structure**: Maps fixed vs. variable costs, COGS breakdown, SG&A components, R&D allocation
4. **Three-Statement Integration**: Links income statement → balance sheet → cash flow statement with proper circular reference handling (interest ↔ debt)
5. **Output Dashboards**: Key metrics, ratios, charts-ready data, scenario comparison tables
6. **Integrity Checks**: Balance sheet balances, cash flow reconciliation, ratio sanity checks

## Example Usage

**Input:**
```
/financial-model company:"NovaBev GmbH" type:three-statement periods:5 currency:EUR
```

**Output:**
```
# NovaBev GmbH — Three-Statement Financial Model
## Projection Period: 2026E–2030E | Currency: EUR thousands | Standard: HGB

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## A. ASSUMPTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Driver                    | 2025A | 2026E | 2027E | 2028E | 2029E | 2030E |
|---------------------------|-------|-------|-------|-------|-------|-------|
| Revenue growth (%)        | 8.2%  | 10.0% | 9.0%  | 8.0%  | 7.0%  | 6.0%  |
| Gross margin (%)          | 42.0% | 42.5% | 43.0% | 43.5% | 43.5% | 44.0% |
| SG&A as % of revenue      | 22.0% | 21.5% | 21.0% | 20.5% | 20.0% | 19.5% |
| Capex as % of revenue     | 5.0%  | 6.0%  | 5.5%  | 5.0%  | 4.5%  | 4.5%  |
| DSO (days)                | 45    | 45    | 43    | 42    | 42    | 40    |
| DPO (days)                | 60    | 60    | 60    | 58    | 58    | 55    |
| Tax rate (%)              | 30.0% | 30.0% | 30.0% | 30.0% | 30.0% | 30.0% |

[Assumption: Revenue growth decelerates as market matures]
[Assumption: Margin expansion from operational efficiencies]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## B. INCOME STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| EUR '000               | 2025A  | 2026E  | 2027E  | 2028E  | 2029E  | 2030E  |
|-------------------------|--------|--------|--------|--------|--------|--------|
| Revenue                 | 12,500 | 13,750 | 14,988 | 16,187 | 17,320 | 18,359 |
| COGS                    | (7,250)| (7,906)| (8,543)| (9,146)| (9,786)|(10,281)|
| Gross Profit            | 5,250  | 5,844  | 6,445  | 7,041  | 7,534  | 8,078  |
| SG&A                    | (2,750)| (2,956)| (3,147)| (3,318)| (3,464)| (3,580)|
| EBITDA                  | 2,500  | 2,888  | 3,298  | 3,723  | 4,070  | 4,498  |
| D&A                     | (500)  | (550)  | (590)  | (620)  | (640)  | (660)  |
| EBIT                    | 2,000  | 2,338  | 2,708  | 3,103  | 3,430  | 3,838  |
| Net Interest            | (120)  | (110)  | (95)   | (80)   | (65)   | (50)   |
| EBT                     | 1,880  | 2,228  | 2,613  | 3,023  | 3,365  | 3,788  |
| Tax                     | (564)  | (668)  | (784)  | (907)  | (1,010)| (1,136)|
| Net Income              | 1,316  | 1,560  | 1,829  | 2,116  | 2,356  | 2,652  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## C. BALANCE SHEET (abbreviated)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Full balance sheet with working capital, PP&E, debt schedule, equity]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## D. CASH FLOW STATEMENT (abbreviated)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Operating, investing, financing cash flows with FCF calculation]

### Integrity Checks
✓ Balance sheet balances in all periods
✓ Cash flow reconciles to balance sheet cash
✓ Net debt consistent across statements

### Key Output Metrics
| Metric           | 2026E | 2027E | 2028E | 2029E | 2030E |
|------------------|-------|-------|-------|-------|-------|
| Revenue growth   | 10.0% | 9.0%  | 8.0%  | 7.0%  | 6.0%  |
| EBITDA margin    | 21.0% | 22.0% | 23.0% | 23.5% | 24.5% |
| FCF yield        | 8.2%  | 9.1%  | 10.3% | 11.2% | 12.5% |
| Net debt/EBITDA  | 1.8x  | 1.5x  | 1.2x  | 0.9x  | 0.6x  |
```

## Related Agents

- **fpa-analyst** — Primary agent for model construction and assumptions
- **investment-banker** — For transaction-oriented models (M&A, LBO)
- **controller** — For validating cost structures and accounting treatment
