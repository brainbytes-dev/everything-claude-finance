---
description: Build leveraged buyout model with returns analysis
agent: pe-analyst
secondary_agent: investment-banker
arguments:
  - name: target
    description: Target company name
    required: true
  - name: entry_multiple
    description: Entry EV/EBITDA multiple
    required: false
  - name: hold_period
    description: Holding period in years
    default: "5"
  - name: currency
    description: Output currency
    default: USD
---

# /lbo-model — LBO Analysis

## What This Command Does

Constructs a full leveraged buyout model including sources & uses, debt structure, operating projections, debt paydown schedule, and returns analysis (IRR, MOIC) under base, upside, and downside scenarios. Determines maximum bid price for target return thresholds.

## When to Use

- Private equity investment committee memos
- Buy-side M&A bid pricing (sponsor-backed)
- Management buyout (MBO) structuring
- Recapitalization analysis
- Secondary buyout evaluation
- Co-investment analysis

## How It Works

1. **Sources & Uses**: Purchase price, financing structure, equity check, fees and expenses
2. **Debt Structure**: Senior secured, second lien, mezzanine, seller notes — with terms and covenants
3. **Operating Model**: Revenue, EBITDA projections with margin expansion assumptions
4. **Debt Schedule**: Mandatory and optional prepayments, cash sweep, revolver usage
5. **Returns Analysis**: Exit at various multiples, IRR/MOIC sensitivity, attribution analysis
6. **Scenario Modeling**: Base, upside, downside with key driver sensitivities

## Example Usage

**Input:**
```
/lbo-model target:"PrecisionParts GmbH" entry_multiple:8.5 hold_period:5 currency:EUR
```

**Output:**
```
# LBO Model — PrecisionParts GmbH
## Entry: 8.5x EBITDA | Hold: 5 years | Currency: EUR millions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Sources & Uses
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Sources           | EUR M | x EBITDA | Uses              | EUR M  |
|-------------------|-------|----------|-------------------|--------|
| Senior Term Loan A| 80.0  | 2.7x     | Enterprise Value  | 255.0  |
| Senior Term Loan B| 50.0  | 1.7x     | Transaction Fees  | 8.5    |
| Mezzanine         | 30.0  | 1.0x     | Financing Fees    | 4.5    |
| Equity (Sponsor)  | 95.0  | 3.2x     | Cash to B/S       | 5.0    |
| Management rollover| 18.0 | 0.6x     |                   |        |
| **Total Sources** |**273.0**|**9.1x**| **Total Uses**    |**273.0**|

Entry EBITDA: EUR 30.0M | Entry EV: EUR 255.0M (8.5x)
Total Leverage: 5.3x | Equity: 41.4% of total

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Operating Projections (Base Case)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| EUR M           | Entry | Yr 1  | Yr 2  | Yr 3  | Yr 4  | Yr 5  |
|-----------------|-------|-------|-------|-------|-------|-------|
| Revenue         | 180.0 | 193.0 | 208.0 | 224.6 | 240.3 | 255.0 |
| Growth          | —     | 7.2%  | 7.8%  | 8.0%  | 7.0%  | 6.1%  |
| EBITDA          | 30.0  | 33.5  | 37.4  | 42.1  | 46.0  | 50.2  |
| Margin          | 16.7% | 17.4% | 18.0% | 18.7% | 19.1% | 19.7% |
| Capex           | (9.0) | (9.7) | (10.4)| (11.2)| (12.0)| (12.8)|
| FCF (pre-debt)  | —     | 18.2  | 21.0  | 24.5  | 27.2  | 30.0  |

[Assumption: Margin expansion from operational improvements and scale]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Debt Paydown Schedule
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| EUR M            | Entry | Yr 1  | Yr 2  | Yr 3  | Yr 4  | Yr 5  |
|------------------|-------|-------|-------|-------|-------|-------|
| Senior TLA       | 80.0  | 68.0  | 54.5  | 39.0  | 21.5  | 2.0   |
| Senior TLB       | 50.0  | 50.0  | 50.0  | 50.0  | 50.0  | 42.0  |
| Mezzanine        | 30.0  | 30.0  | 30.0  | 30.0  | 30.0  | 30.0  |
| **Total Debt**   |**160.0**|**148.0**|**134.5**|**119.0**|**101.5**|**74.0**|
| Net Debt/EBITDA  | 5.3x  | 4.4x  | 3.6x  | 2.8x  | 2.2x  | 1.5x  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Returns Analysis (Year 5 Exit)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Exit Multiple | Exit EV | Equity Value | MOIC  | IRR   |
|---------------|---------|-------------|-------|-------|
| 7.0x          | 351.4   | 277.4       | 2.5x  | 19.8% |
| 7.5x          | 376.5   | 302.5       | 2.7x  | 21.6% |
| **8.0x**      |**401.6**|**327.6**    |**2.9x**|**23.3%**|
| 8.5x (no Δ)  | 426.7   | 352.7       | 3.1x  | 25.0% |
| 9.0x          | 451.8   | 377.8       | 3.3x  | 26.5% |

### Returns Attribution (Base Case, 8.0x exit)
| Driver              | Contribution to MOIC |
|---------------------|---------------------|
| EBITDA growth       | 1.2x                |
| Debt paydown        | 0.8x                |
| Multiple expansion  | (0.1x)              |
| **Total**           | **2.9x**            |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Scenario Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Scenario | EBITDA Exit | Multiple | IRR   | MOIC |
|----------|-------------|----------|-------|------|
| Downside | 40.0        | 7.0x     | 12.5% | 1.8x |
| Base     | 50.2        | 8.0x     | 23.3% | 2.9x |
| Upside   | 58.0        | 9.0x     | 32.1% | 4.0x |

### Investment Decision: PROCEED — meets 20% IRR hurdle in base case.
```

## Related Agents

- **pe-analyst** — Primary agent for LBO modeling and returns analysis
- **investment-banker** — For deal structuring and financing terms
- **credit-analyst** — For debt capacity and covenant analysis
