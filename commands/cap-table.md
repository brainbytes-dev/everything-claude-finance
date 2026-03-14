---
description: Build and analyze cap table with dilution modeling
agent: vc-analyst
arguments:
  - name: company
    description: Company name
    required: true
  - name: action
    description: Action (build, model-round, waterfall, dilution, convert-notes)
    default: build
  - name: round
    description: Round to model (seed, series-a, series-b, series-c, exit)
    required: false
---

# /cap-table — Cap Table Analysis

## What This Command Does

Builds, analyzes, and models capitalization tables including common stock, preferred stock (with all preference features), options/warrants, convertible instruments, and SAFEs. Models dilution impact of new rounds and produces waterfall analyses for exit scenarios.

## When to Use

- Pre-funding cap table cleanup and modeling
- New round impact analysis (dilution to existing holders)
- Exit waterfall calculation (who gets what at various exit prices)
- SAFE/convertible note conversion modeling
- Option pool creation or expansion impact
- Secondary transaction pricing

## How It Works

1. **Current State**: Maps all outstanding securities — common, preferred (each series), options (vested/unvested), warrants, convertible notes, SAFEs
2. **Rights Mapping**: Documents liquidation preferences, participation rights, anti-dilution provisions, conversion ratios
3. **Round Modeling**: Applies new investment terms — pre/post-money valuation, option pool shuffle, pro-rata rights
4. **Dilution Analysis**: Shows ownership percentages before and after, dilution per stakeholder class
5. **Waterfall Analysis**: Calculates distribution at various exit values considering preference stacks

## Example Usage

**Input:**
```
/cap-table company:"HealthOS" action:model-round round:series-a
```

**Output:**
```
# Cap Table — HealthOS Inc.
## Action: Series A Round Modeling | Date: 2026-03-14

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Pre-Money Cap Table (Current State)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Holder              | Shares      | Type          | Ownership |
|---------------------|-------------|---------------|-----------|
| Founder A           | 4,000,000   | Common        | 40.0%     |
| Founder B           | 3,000,000   | Common        | 30.0%     |
| Angel Investors     | 1,000,000   | Common        | 10.0%     |
| SAFE Holders        | (converts)  | SAFE          | ~8.3%     |
| ESOP (allocated)    | 800,000     | Options       | 8.0%      |
| ESOP (unallocated)  | 200,000     | Option pool   | 2.0%      |
| Advisor pool        | 170,000     | Options       | 1.7%      |
| **Fully Diluted**   |**10,000,000**|              | **100.0%**|

Outstanding SAFEs:
- SAFE 1: $500K at $6M cap, no discount (Angel Group Alpha)
- SAFE 2: $300K at $8M cap, 20% discount (Accelerator Beta)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Series A Terms (Proposed)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Term                      | Value                              |
|---------------------------|------------------------------------|
| Pre-money valuation       | $12,000,000                        |
| Investment amount         | $4,000,000                         |
| Post-money valuation      | $16,000,000                        |
| Price per share           | $1.20                              |
| New shares issued         | 3,333,333                          |
| Option pool increase to   | 15% post-money (shuffle)           |
| Liquidation preference    | 1x non-participating               |
| Anti-dilution             | Broad-based weighted average        |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Post-Series A Cap Table
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Holder              | Shares      | Type        | Pre-A % | Post-A % | Dilution |
|---------------------|-------------|-------------|---------|----------|----------|
| Founder A           | 4,000,000   | Common      | 40.0%   | 27.6%    | -12.4pp  |
| Founder B           | 3,000,000   | Common      | 30.0%   | 20.7%    | -9.3pp   |
| Angel Investors     | 1,000,000   | Common      | 10.0%   | 6.9%     | -3.1pp   |
| SAFE → Common       | 1,136,111   | Common      | 8.3%    | 7.8%     | -0.5pp   |
| Series A Investor   | 3,333,333   | Pref A      | —       | 23.0%    | New      |
| ESOP (total)        | 2,030,556   | Options     | 10.0%   | 14.0%    | +4.0pp   |
| Advisors            | 170,000     | Options     | 1.7%    | —        | (in ESOP)|
| **Fully Diluted**   |**14,500,000**|            |**100%** | **100%** |          |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Exit Waterfall (1x Non-Participating Pref)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Exit Value ($M) | Series A   | Founders   | Angels/SAFEs | ESOP     |
|-----------------|------------|------------|--------------|----------|
| $8M             | $4.0M (pref)| $2.5M     | $0.8M       | $0.7M    |
| $16M (1x)       | $4.0M→conv | $4.4M     | $2.4M       | $2.2M    |
| $30M            | $6.9M      | $8.3M     | $4.4M       | $4.2M    |
| $50M            | $11.5M     | $13.8M    | $7.4M       | $7.0M    |
| $100M           | $23.0M     | $27.6M    | $14.7M      | $14.0M   |

Note: Series A converts to common at exit values where conversion
yields more than 1x preference ($17.4M+ exit).
```

## Related Agents

- **vc-analyst** — Primary agent for cap table modeling
- **investment-banker** — For IPO and M&A exit structuring
- **tax-specialist** — For tax implications of equity structures
