---
description: Create budget plans and rolling forecasts with variance tracking
agent: fpa-analyst
arguments:
  - name: entity
    description: Business unit, department, or company name
    required: true
  - name: type
    description: Budget type (annual, quarterly-reforecast, rolling-12, zero-based)
    default: annual
  - name: period
    description: Budget period (e.g., FY2026, Q2-2026)
    default: FY2026
  - name: currency
    description: Output currency
    default: USD
---

# /budget-forecast — Budget and Forecast

## What This Command Does

Creates structured budget plans and rolling forecasts with clear assumption documentation, departmental breakdowns, and variance tracking frameworks. Supports annual budgets, quarterly reforecasts, rolling 12-month forecasts, and zero-based budgeting approaches.

## When to Use

- Annual budget cycle preparation
- Quarterly reforecast updates
- New business unit budget creation
- Zero-based budgeting exercises
- Board-ready budget presentations
- Cash flow forecasting for treasury

## How It Works

1. **Revenue Planning**: Top-down and bottom-up revenue build with segment detail
2. **Cost Budgeting**: Fixed vs. variable cost separation, headcount planning, discretionary spend allocation
3. **Capital Budget**: Capex planning with project-level detail and ROI thresholds
4. **Working Capital**: Cash conversion cycle assumptions and seasonal patterns
5. **Consolidation**: Roll-up across departments/entities with elimination entries
6. **Variance Framework**: Sets up tracking structure for actual-vs-budget monitoring

## Example Usage

**Input:**
```
/budget-forecast entity:"Marketing Department" type:annual period:FY2026 currency:USD
```

**Output:**
```
# Marketing Department — Annual Budget FY2026
## Entity: Global Marketing | Currency: USD thousands | Approved: Draft

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Budget Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Category           | FY2025A | FY2026B | Δ %    | Commentary                   |
|--------------------|---------|---------|--------|------------------------------|
| Headcount (FTEs)   | 24      | 28      | +16.7% | 4 new hires (2 digital, 2 content) |
| Personnel costs    | 2,880   | 3,500   | +21.5% | Includes new hires + 4% raises |
| Program spend      | 1,800   | 2,100   | +16.7% | Shift to digital channels    |
| Technology/tools   | 350     | 420     | +20.0% | New marketing automation     |
| Travel & events    | 200     | 250     | +25.0% | 2 additional trade shows     |
| **Total Budget**   | **5,230** | **6,270** | **+19.9%** |                        |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Monthly Phasing
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| USD '000 | Jan | Feb | Mar | Q1   | Apr | May | Jun | Q2   | H1    |
|----------|-----|-----|-----|------|-----|-----|-----|------|-------|
| Personnel| 280 | 280 | 280 | 840  | 292 | 292 | 292 | 876  | 1,716 |
| Programs | 120 | 150 | 200 | 470  | 175 | 175 | 225 | 575  | 1,045 |
| Tech     | 35  | 35  | 35  | 105  | 35  | 35  | 35  | 105  | 210   |
| Travel   | 10  | 15  | 30  | 55   | 20  | 25  | 20  | 65   | 120   |
| **Total**| 445 | 480 | 545 |1,470 | 522 | 527 | 572 |1,621 | 3,091 |

[Assumption: New hires start April 1 — personnel ramps in Q2]
[Assumption: Trade show spend concentrated in Mar and Sep]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## KPI Targets
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| KPI                    | FY2025A | FY2026B | Target Basis            |
|------------------------|---------|---------|-------------------------|
| CAC (Customer Acq.)    | $285    | $250    | Improve with automation  |
| Marketing % of revenue | 8.2%    | 7.8%    | Scale leverage           |
| MQL to SQL conversion  | 18%     | 22%     | Better targeting         |
| Pipeline contribution  | $32M    | $42M    | +31% aligned to rev plan |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Variance Tracking Template
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Category    | Budget | Actual | Variance | Var % | Explanation |
|-------------|--------|--------|----------|-------|-------------|
| Personnel   | —      | —      | —        | —     |             |
| Programs    | —      | —      | —        | —     |             |
| Technology  | —      | —      | —        | —     |             |
| Travel      | —      | —      | —        | —     |             |
| **Total**   | —      | —      | —        | —     |             |

Threshold: Variances > 5% require written explanation.
Threshold: Variances > 10% require VP approval for corrective action.
```

## Related Agents

- **fpa-analyst** — Primary agent for budgeting and forecasting
- **controller** — For cost allocation and accounting alignment
- **cfo-advisor** — For strategic budget priorities and trade-offs
