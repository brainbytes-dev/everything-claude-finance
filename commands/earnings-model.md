---
description: Build earnings model with consensus comparison and scenario analysis
agent: equity-researcher
arguments:
  - name: company
    description: Company name or ticker
    required: true
  - name: depth
    description: Model depth (quick, standard, deep-dive)
    default: standard
  - name: periods
    description: Forecast quarters or years
    default: "8 quarters"
---

# /earnings-model — Build Earnings Model

## What This Command Does

Constructs a detailed earnings model for a public or pre-IPO company with revenue segment build-up, margin analysis, EPS estimates, and comparison to consensus expectations. Identifies key earnings drivers and models upside/downside scenarios relative to market expectations.

## When to Use

- Pre-earnings analysis and estimate revision
- Initiating coverage on a new stock
- Quarterly model updates after earnings release
- Identifying earnings surprise potential
- Revenue and margin trend analysis
- Investor presentation preparation

## How It Works

1. **Revenue Build-Up**: Segment-level revenue modeling with volume/price/mix decomposition
2. **Margin Framework**: Gross margin bridge, operating leverage analysis, cost structure mapping
3. **Below-the-Line**: Interest, tax rate, share count (diluted), non-recurring items
4. **EPS Calculation**: GAAP and adjusted EPS with clear reconciliation
5. **Consensus Comparison**: Maps estimates against street consensus, identifies variance drivers
6. **Scenario Matrix**: Bull/base/bear cases with probability weighting

## Example Usage

**Input:**
```
/earnings-model company:"CloudMetrics Inc (CMET)" depth:standard periods:"8 quarters"
```

**Output:**
```
# Earnings Model — CloudMetrics Inc. (CMET)
## Model Depth: Standard | Periods: Q1'26–Q4'27 | Currency: USD

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Revenue Model — Segment Build-Up
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| USD M         | Q1'26E| Q2'26E| Q3'26E| Q4'26E| FY26E | FY27E  |
|---------------|-------|-------|-------|-------|-------|--------|
| SaaS ARR      | 142   | 150   | 159   | 168   | 619   | 780    |
| Growth YoY    | 28%   | 26%   | 25%   | 24%   | 26%   | 26%    |
| Services      | 18    | 19    | 20    | 22    | 79    | 95     |
| Growth YoY    | 12%   | 10%   | 11%   | 15%   | 12%   | 20%    |
| **Total Rev** |**160**|**169**|**179**|**190**|**698**|**875** |
| **Growth**    |**26%**|**24%**|**23%**|**23%**|**24%**|**25%** |

Key driver: Net revenue retention 118% (assumption: stable, slight expansion)
New logo adds: ~120/quarter (stable pipeline)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## P&L Model
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| USD M              | FY25A | FY26E  | FY27E  | YoY Δ |
|--------------------|-------|--------|--------|-------|
| Revenue            | 563   | 698    | 875    | +25%  |
| Gross Profit       | 410   | 523    | 672    |       |
| Gross Margin       | 72.8% | 74.9%  | 76.8%  | +190bp|
| S&M                | (186) | (216)  | (253)  |       |
| R&D                | (124) | (146)  | (175)  |       |
| G&A                | (52)  | (59)   | (70)   |       |
| **Operating Income**|**48**|**102** |**174** |       |
| Op. Margin         | 8.5%  | 14.6%  | 19.9%  | +530bp|
| Interest (net)     | (5)   | (3)    | (1)    |       |
| Tax (22%)          | (9)   | (22)   | (38)   |       |
| **Net Income**     |**34** |**77**  |**135** |       |

| Per Share           | FY25A | FY26E  | FY27E  |
|---------------------|-------|--------|--------|
| Diluted shares (M)  | 210   | 215    | 218    |
| GAAP EPS             | $0.16 | $0.36  | $0.62  |
| SBC adjustment       | $0.28 | $0.25  | $0.23  |
| **Adjusted EPS**     |**$0.44**|**$0.61**|**$0.85**|

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## vs. Consensus
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Metric        | Our Est. | Consensus | Delta  | Likely Driver          |
|---------------|----------|-----------|--------|------------------------|
| FY26 Revenue  | $698M    | $685M     | +1.9%  | Higher NRR assumption  |
| FY26 Adj. EPS | $0.61    | $0.57     | +7.0%  | Better op. leverage    |
| FY27 Revenue  | $875M    | $852M     | +2.7%  | Services acceleration  |
| FY27 Adj. EPS | $0.85    | $0.78     | +9.0%  | Margin expansion       |

Conclusion: Street underestimates operating leverage. Positive surprise likely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Scenario Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Scenario | FY26 Rev | FY26 EPS | Probability | Key Assumption         |
|----------|----------|----------|-------------|------------------------|
| Bull     | $720M    | $0.68    | 25%         | NRR > 120%, faster wins|
| Base     | $698M    | $0.61    | 55%         | NRR 118%, steady growth|
| Bear     | $665M    | $0.48    | 20%         | NRR drops to 112%, churn|

Probability-weighted EPS: $0.60
```

## Related Agents

- **equity-researcher** — Primary agent for earnings modeling
- **fpa-analyst** — For internal company earnings projections
- **investment-banker** — For transaction-oriented earnings analysis
