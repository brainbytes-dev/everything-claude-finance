---
description: Analyze and compare term sheet provisions
agent: vc-analyst
arguments:
  - name: stage
    description: Funding stage (pre-seed, seed, series-a, series-b, growth, debt)
    required: true
  - name: perspective
    description: Perspective for analysis (founder, investor, both)
    default: both
  - name: jurisdiction
    description: Legal jurisdiction (US-DE, US-CA, DE, UK)
    default: US-DE
---

# /term-sheet — Analyze Term Sheet

## What This Command Does

Performs a detailed analysis of venture capital or growth equity term sheets. Evaluates each provision for market-standard compliance, identifies founder-friendly vs. investor-friendly terms, flags unusual or aggressive clauses, and provides negotiation guidance from the selected perspective.

## When to Use

- Reviewing an incoming term sheet from an investor
- Drafting a term sheet for a new investment
- Comparing multiple term sheets from competing investors
- Educating founders on term sheet implications
- Preparing for term sheet negotiation
- Post-signing term sheet compliance review

## How It Works

1. **Provision Mapping**: Categorizes all terms into economic (valuation, liquidation, anti-dilution) and control (board, voting, protective provisions) buckets
2. **Market Comparison**: Benchmarks each provision against market standards for the stage and geography
3. **Impact Analysis**: Models the financial and governance impact of each material provision
4. **Red Flag Detection**: Identifies terms that are unusual, aggressive, or potentially problematic
5. **Negotiation Guide**: Suggests negotiation positions and fallback alternatives for each flagged term

## Example Usage

**Input:**
```
/term-sheet stage:series-a perspective:both jurisdiction:US-DE
```

**Output:**
```
# Term Sheet Analysis — Series A
## Perspective: Balanced (Founder + Investor) | Jurisdiction: Delaware

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Economic Terms Assessment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Provision                | Term            | Market Std    | Assessment      |
|--------------------------|-----------------|---------------|-----------------|
| Pre-money valuation      | $12M            | $10–15M       | ✓ Market        |
| Investment amount        | $4M             | $3–6M         | ✓ Market        |
| Liquidation preference   | 1x non-part.    | 1x non-part.  | ✓ Market        |
| Dividends                | 8% non-cumul.   | 6-8% non-cum. | ✓ Market        |
| Anti-dilution            | Broad WA        | Broad WA      | ✓ Market        |
| Pay-to-play              | None            | Uncommon at A  | ✓ Market        |
| Option pool              | 15% post-money  | 10-15%        | ⚠ High end      |

### Economic Deep-Dive

**Liquidation Preference: 1x Non-Participating** ✓
- Founder view: Best-case scenario. Investor chooses preference OR conversion.
- Investor view: Standard. Provides downside protection without capping upside.
- Impact: At 3x exit, investor converts to common (better than 1x return).

**Option Pool: 15% Post-Money** ⚠
- Founder view: Pre-money option pool shuffle effectively reduces valuation.
  15% post = $2.4M carved from founders' value. Negotiate down to 10-12%.
- Investor view: Ensures adequate equity for hiring plan without near-term dilution.
- Effective pre-money: $12M stated, but ~$10.2M after pool creation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Control Terms Assessment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Provision                | Term             | Market Std    | Assessment      |
|--------------------------|------------------|---------------|-----------------|
| Board composition        | 2 founders, 1 inv, 1 ind | 2/1/1  | ✓ Market        |
| Protective provisions    | Standard list    | Standard      | ✓ Market        |
| Drag-along               | Majority pref + common | Standard | ✓ Market       |
| Information rights       | Monthly + quarterly | Standard   | ✓ Market        |
| Pro-rata rights          | Major investors  | Standard      | ✓ Market        |
| ROFR on secondary        | Company + investor | Standard   | ✓ Market        |
| Founder vesting          | 4yr/1yr cliff, reset | Negotiable | 🔴 Aggressive   |
| No-shop                  | 45 days          | 30-45 days    | ⚠ High end      |

### Control Deep-Dive

**Founder Vesting Reset** 🔴
- Founder view: CRITICAL — vesting reset means founders restart 4-year
  vesting from scratch. Prior vesting is lost. Strong pushback warranted.
  Counter: Credit time served, start from current vested position.
- Investor view: Ensures founder commitment post-investment.
- Recommendation: Compromise — credit 50% of time served, or use
  acceleration triggers on change of control.

**No-Shop: 45 Days** ⚠
- Founder view: 30 days is more standard. 45 days limits negotiation leverage.
- Investor view: Adequate time for due diligence.
- Recommendation: Accept if due diligence is genuinely complex; otherwise push to 30.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Negotiation Priorities
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Priority | Issue              | Ask                          | Fallback        |
|----------|--------------------|------------------------------|-----------------|
| 1        | Founder vesting    | Credit all time served       | Credit 50%      |
| 2        | Option pool size   | Reduce to 10% post-money     | 12% post-money  |
| 3        | No-shop period     | Reduce to 30 days            | 35 days         |
| 4        | Acceleration       | Add double-trigger accel.    | Single trigger   |

### Overall Assessment: FAVORABLE with one critical issue (vesting reset).
Resolve vesting before signing. All other terms are market-standard.
```

## Related Agents

- **vc-analyst** — Primary agent for term sheet analysis
- **pe-analyst** — For growth equity and later-stage terms
- **cfo-advisor** — For company-side strategic considerations
