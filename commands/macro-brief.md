---
description: Generate macroeconomic briefing with impact analysis
agent: macro-economist
arguments:
  - name: region
    description: Region focus (us, eurozone, global, china, emerging-markets)
    default: global
  - name: focus
    description: Topic focus (rates, inflation, growth, fx, commodities, full)
    default: full
  - name: horizon
    description: Forecast horizon (near-term, medium-term, long-term)
    default: medium-term
---

# /macro-brief — Macroeconomic Briefing

## What This Command Does

Generates a structured macroeconomic briefing covering GDP growth, inflation, monetary policy, fiscal policy, FX, and commodity outlook. Translates macro developments into implications for financial markets, corporate strategy, and investment decisions.

## When to Use

- Weekly/monthly macro updates for investment committees
- Strategy meeting preparation
- FX and rates exposure analysis
- Sector impact assessment from macro shifts
- Client advisory macro context
- Annual outlook preparation

## How It Works

1. **Data Synthesis**: Aggregates key macro indicators and recent releases
2. **Trend Assessment**: Identifies current cycle position and trajectory
3. **Policy Analysis**: Evaluates central bank stance and fiscal direction
4. **Forecast Framework**: Maps consensus and contrarian views with probabilities
5. **Impact Translation**: Connects macro developments to asset classes, sectors, and corporates
6. **Risk Scenarios**: Identifies tail risks and black swan potential

## Example Usage

**Input:**
```
/macro-brief region:eurozone focus:full horizon:medium-term
```

**Output:**
```
# Macroeconomic Briefing — Eurozone
## Horizon: Medium-Term (6–18 months) | Date: 2026-03-14

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Key Indicators Dashboard
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Indicator              | Current  | 6M Ago   | Our View | Consensus |
|------------------------|----------|----------|----------|-----------|
| GDP Growth (YoY)       | 1.2%     | 0.8%     | 1.5%     | 1.3%      |
| CPI Inflation (YoY)    | 2.3%     | 2.8%     | 2.0%     | 2.1%      |
| Core CPI               | 2.5%     | 3.0%     | 2.2%     | 2.3%      |
| Unemployment           | 6.2%     | 6.4%     | 6.0%     | 6.1%      |
| ECB Deposit Rate       | 2.50%    | 3.00%    | 2.00%    | 2.25%     |
| EUR/USD                | 1.08     | 1.05     | 1.12     | 1.10      |
| 10yr Bund yield        | 2.35%    | 2.60%    | 2.10%    | 2.20%     |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Growth Outlook
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cycle position: Early recovery

The Eurozone economy is in the early stages of a modest recovery.
Manufacturing PMIs have crossed back above 50, services remain
resilient, and consumer confidence is improving alongside real
wage gains as inflation retreats.

| Growth Driver           | Direction | Magnitude | Confidence |
|-------------------------|-----------|-----------|------------|
| Consumer spending       | Positive  | Moderate  | High       |
| Fixed investment        | Positive  | Weak      | Medium     |
| Government spending     | Positive  | Moderate  | High       |
| Net exports             | Neutral   | Flat      | Medium     |
| Inventory cycle         | Positive  | Modest    | Low        |

Key risk: Trade policy uncertainty dampening capex decisions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Monetary Policy — ECB
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Current rate: 2.50% | Our terminal: 2.00% | Market pricing: 2.25%

Expected path:
- April 2026: -25bp to 2.25% (probability: 85%)
- June 2026: -25bp to 2.00% (probability: 65%)
- September 2026: Hold at 2.00% (probability: 70%)

We are 25bp more dovish than consensus. Rationale: inflation returning
to target faster than ECB projections, labor market loosening.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Market & Corporate Implications
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Asset / Sector          | Implication                          | Action     |
|-------------------------|--------------------------------------|------------|
| Euro IG credit          | Spread compression likely, rate tailwind | Overweight |
| European equities       | Earnings recovery, still cheap vs US | Overweight |
| Real estate             | Rate cuts support revaluation        | Neutral+   |
| Banks                   | NIM pressure from rate cuts          | Underweight|
| Exporters               | EUR strength headwind                | Underweight|
| EUR-funded borrowers    | Refinancing conditions improving     | Positive   |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Tail Risks
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Risk                    | Probability | Impact   | Hedge                  |
|-------------------------|-------------|----------|------------------------|
| Trade war escalation    | 20%         | High     | Defensive positioning  |
| Inflation re-acceleration| 10%        | High     | Duration reduction     |
| Sovereign stress (Italy)| 5%          | Very High| BTP-Bund spread monitor|
| Energy price shock      | 10%         | High     | Energy hedge overlay   |

### Key Dates to Watch
- Apr 17: ECB rate decision
- Apr 30: Eurozone Q1 GDP flash
- May 5: Germany industrial production
- Jun 5: ECB rate decision + updated projections
```

## Related Agents

- **macro-economist** — Primary agent for macroeconomic analysis
- **cfo-advisor** — For corporate strategy implications
- **equity-researcher** — For market and sector implications
