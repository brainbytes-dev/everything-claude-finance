---
description: Analyze budget-to-actual variances with root cause identification
agent: fpa-analyst
secondary_agent: controller
arguments:
  - name: entity
    description: Business unit or cost center
    required: true
  - name: period
    description: Analysis period (e.g., Q1-2026, Jan-2026, YTD)
    required: true
  - name: threshold
    description: Minimum variance percentage to flag
    default: "5"
---

# /variance-analysis — Analyze Budget Variances

## What This Command Does

Performs a structured variance analysis comparing actual results to budget, prior year, or forecast. Decomposes variances into price/volume/mix effects, identifies root causes, and provides actionable recommendations. Supports revenue, cost, and margin variance decomposition.

## When to Use

- Monthly or quarterly management reporting
- Board reporting variance explanations
- Cost overrun investigation
- Revenue shortfall analysis
- Reforecast trigger assessment
- Performance review preparation

## How It Works

1. **Data Comparison**: Maps actuals against budget, forecast, and prior year
2. **Materiality Screening**: Filters variances by absolute amount and percentage threshold
3. **Decomposition**: Breaks variances into price, volume, mix, timing, and FX components
4. **Root Cause Analysis**: Identifies operational drivers behind each material variance
5. **Trend Detection**: Compares current variance patterns to prior periods
6. **Action Items**: Proposes corrective actions for unfavorable variances and reinforcement for favorable ones

## Example Usage

**Input:**
```
/variance-analysis entity:"EMEA Sales Division" period:Q1-2026 threshold:5
```

**Output:**
```
# Variance Analysis — EMEA Sales Division
## Period: Q1-2026 | Currency: EUR thousands | Threshold: ≥5%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Executive Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| P&L Line          | Budget | Actual | Var (EUR) | Var %  | Flag |
|-------------------|--------|--------|-----------|--------|------|
| Revenue           | 12,500 | 11,800 | (700)     | -5.6%  | ⚠    |
| COGS              | (7,500)| (7,350)| 150       | +2.0%  | —    |
| Gross Profit      | 5,000  | 4,450  | (550)     | -11.0% | 🔴   |
| Sales & Marketing | (2,200)| (2,450)| (250)     | -11.4% | 🔴   |
| G&A               | (800)  | (780)  | 20        | +2.5%  | —    |
| **EBIT**          |**2,000**|**1,220**|**(780)** |**-39.0%**| 🔴 |

Overall: EBIT EUR 780K below budget. Revenue shortfall compounded by
overspend in Sales & Marketing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Revenue Variance Decomposition
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Component      | Impact (EUR) | Explanation                              |
|----------------|-------------|------------------------------------------|
| Volume effect  | (450)       | 3 large deals slipped to Q2              |
| Price effect   | (180)       | Competitive pressure in DACH segment     |
| Mix effect     | (120)       | Higher share of lower-margin products    |
| FX effect      | +50         | GBP stronger than budgeted               |
| **Total**      | **(700)**   |                                          |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## S&M Overspend Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Category         | Budget | Actual | Var   | Root Cause                    |
|------------------|--------|--------|-------|-------------------------------|
| Headcount costs  | 1,400  | 1,420  | (20)  | Unbudgeted overtime           |
| Digital marketing| 400    | 520    | (120) | Unplanned campaign to recover pipeline |
| Events/travel    | 250    | 340    | (90)  | Additional trade show added   |
| Other            | 150    | 170    | (20)  | Within tolerance              |
| **Total S&M**    |**2,200**|**2,450**|**(250)**|                            |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Recommended Actions
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. **Revenue recovery**: Accelerate Q2 pipeline — 3 slipped deals worth EUR 450K
   should close by April. Weekly deal tracking recommended.
2. **Pricing discipline**: Review DACH discount authority. Implement deal desk
   approval for discounts > 15%.
3. **S&M cost control**: Freeze discretionary marketing spend until revenue
   catches up. Estimated savings EUR 80K in Q2.
4. **Reforecast**: Recommend updating full-year forecast — current trajectory
   implies EUR 1.5M–2.0M EBIT shortfall for FY2026.

### Trend Watch
This is the second consecutive quarter with revenue below budget.
Q4-2025 was -3.2%, Q1-2026 is -5.6%. Pattern suggests structural
issue rather than timing — investigate market share dynamics.
```

## Related Agents

- **fpa-analyst** — Primary agent for variance analysis
- **controller** — For cost accounting variances and allocation issues
- **cfo-advisor** — For strategic implications of persistent variances
