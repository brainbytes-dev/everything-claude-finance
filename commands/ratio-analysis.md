---
description: Comprehensive financial ratio analysis with peer benchmarking
agent: credit-analyst
secondary_agent: equity-researcher
arguments:
  - name: company
    description: Company name or ticker
    required: true
  - name: peers
    description: Comma-separated peer names for comparison
    required: false
  - name: periods
    description: Number of historical periods to analyze
    default: "3"
---

# /ratio-analysis — Financial Ratio Analysis

## What This Command Does

Performs a comprehensive financial ratio analysis covering profitability, liquidity, solvency, efficiency, and market valuation ratios. Benchmarks against industry peers, identifies trends, and highlights areas of strength and concern. Provides DuPont decomposition and Z-score analysis.

## When to Use

- Credit analysis and lending decisions
- Equity research fundamental analysis
- Management performance evaluation
- Peer comparison and competitive positioning
- Trend analysis for early warning signals
- Annual report analysis and interpretation

## How It Works

1. **Ratio Calculation**: Computes 25+ financial ratios across five categories
2. **Trend Analysis**: Identifies improving, stable, or deteriorating trends over time
3. **Peer Benchmarking**: Compares ratios against selected peers or industry medians
4. **DuPont Analysis**: Decomposes ROE into margin, turnover, and leverage components
5. **Altman Z-Score**: Calculates financial distress probability
6. **Synthesis**: Highlights key strengths, weaknesses, and areas requiring attention

## Example Usage

**Input:**
```
/ratio-analysis company:"SteelWorks AG" peers:"MetalCorp,AlloyTech,IronBridge" periods:3
```

**Output:**
```
# Financial Ratio Analysis — SteelWorks AG
## Peers: MetalCorp, AlloyTech, IronBridge | Periods: 2023–2025

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Profitability Ratios
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Ratio              | 2023  | 2024  | 2025  | Trend | Peer Med. | vs Peer |
|--------------------|-------|-------|-------|-------|-----------|---------|
| Gross margin       | 28.5% | 27.2% | 29.8% | ↗     | 26.1%     | Above   |
| EBITDA margin      | 14.2% | 12.8% | 15.1% | ↗     | 13.5%     | Above   |
| Operating margin   | 8.5%  | 7.1%  | 9.2%  | ↗     | 8.0%      | Above   |
| Net margin         | 4.8%  | 3.9%  | 5.5%  | ↗     | 4.2%      | Above   |
| ROE                | 12.1% | 9.8%  | 14.2% | ↗     | 11.5%     | Above   |
| ROA                | 5.2%  | 4.1%  | 6.0%  | ↗     | 4.8%      | Above   |
| ROIC               | 9.5%  | 7.8%  | 10.8% | ↗     | 8.9%      | Above   |

Assessment: Strong recovery in 2025 after cyclical dip. Above peers across all metrics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Liquidity Ratios
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Ratio              | 2023  | 2024  | 2025  | Trend | Peer Med. | vs Peer |
|--------------------|-------|-------|-------|-------|-----------|---------|
| Current ratio      | 1.45  | 1.32  | 1.38  | →     | 1.50      | Below   |
| Quick ratio        | 0.82  | 0.75  | 0.80  | →     | 0.95      | Below   |
| Cash ratio         | 0.15  | 0.12  | 0.18  | →     | 0.22      | Below   |

Assessment: ⚠ Liquidity below peer median. Inventory-heavy balance sheet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Solvency / Leverage Ratios
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Ratio              | 2023  | 2024  | 2025  | Trend | Peer Med. | vs Peer |
|--------------------|-------|-------|-------|-------|-----------|---------|
| Net Debt/EBITDA    | 2.8x  | 3.2x  | 2.4x  | ↗     | 2.5x      | In-line |
| Interest coverage  | 4.5x  | 3.8x  | 5.2x  | ↗     | 4.8x      | Above   |
| Debt/Equity        | 0.85  | 0.92  | 0.78  | ↗     | 0.80      | In-line |
| Equity ratio       | 43%   | 40%   | 45%   | ↗     | 44%       | In-line |

Assessment: Leverage improving. Comfortable vs. covenants (max 3.5x).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Efficiency Ratios
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Ratio              | 2023  | 2024  | 2025  | Trend | Peer Med. | vs Peer |
|--------------------|-------|-------|-------|-------|-----------|---------|
| Asset turnover     | 1.08x | 1.05x | 1.10x | →     | 1.15x     | Below   |
| Inventory turnover | 5.2x  | 4.8x  | 5.5x  | ↗     | 6.2x      | Below   |
| DSO                | 48    | 52    | 46    | ↗     | 42        | Below   |
| DPO                | 55    | 58    | 54    | →     | 50        | Above   |
| Cash conv. cycle   | 62    | 68    | 58    | ↗     | 48        | Below   |

Assessment: ⚠ Working capital efficiency lags peers. Inventory management is the gap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## DuPont Decomposition (2025)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ROE = Net Margin × Asset Turnover × Equity Multiplier
14.2% = 5.5% × 1.10x × 2.35x

| Component          | SteelWorks | Peer Median | Driver     |
|--------------------|------------|-------------|------------|
| Net margin         | 5.5%       | 4.2%        | ✓ Strength |
| Asset turnover     | 1.10x      | 1.15x       | ⚠ Weakness |
| Equity multiplier  | 2.35x      | 2.20x       | → Neutral  |

ROE outperformance driven by margin advantage, despite lower efficiency.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Altman Z-Score
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Z = 1.2(WC/TA) + 1.4(RE/TA) + 3.3(EBIT/TA) + 0.6(MVE/TL) + 1.0(S/TA)
Z = 1.2(0.12) + 1.4(0.25) + 3.3(0.10) + 0.6(1.15) + 1.0(1.10)
**Z-Score = 2.51 — GREY ZONE (1.81–2.99)**

Not immediate distress risk, but warrants monitoring. Peer median Z = 2.85.
```

## Related Agents

- **credit-analyst** — Primary agent for credit-focused ratio analysis
- **equity-researcher** — For market valuation ratios and peer comparison
- **fpa-analyst** — For internal management ratio tracking
