---
description: Perform detailed cost analysis and Kostenrechnung
agent: controller
arguments:
  - name: entity
    description: Business unit, product line, or cost center
    required: true
  - name: type
    description: Analysis type (full-cost, marginal, activity-based, target-costing, break-even)
    default: full-cost
  - name: period
    description: Analysis period
    default: FY2025
  - name: currency
    description: Output currency
    default: EUR
---

# /cost-analysis — Kostenrechnung / Cost Analysis

## What This Command Does

Performs structured cost analysis following German Kostenrechnung methodology or international cost accounting standards. Covers Kostenartenrechnung (cost type), Kostenstellenrechnung (cost center), and Kostentraegerrechnung (cost object). Supports full-cost, marginal cost, activity-based costing, target costing, and break-even analyses.

## When to Use

- Product profitability analysis
- Make-or-buy decisions
- Pricing strategy support
- Cost center efficiency analysis
- Break-even calculation for new products/markets
- Cost reduction initiative identification
- Transfer pricing cost-plus calculations

## How It Works

1. **Kostenartenrechnung**: Classifies costs by type — material, personnel, depreciation, other
2. **Kostenstellenrechnung**: Allocates costs to cost centers via BAB (Betriebsabrechnungsbogen)
3. **Kostentraegerrechnung**: Calculates per-unit or per-project costs with full allocation
4. **Contribution Margin**: Multi-stage Deckungsbeitragsrechnung (DB I, II, III)
5. **Break-Even**: Volume and revenue break-even with sensitivity
6. **Benchmarking**: Compares cost structure against industry standards

## Example Usage

**Input:**
```
/cost-analysis entity:"Product Line Alpha" type:full-cost period:FY2025 currency:EUR
```

**Output:**
```
# Kostenrechnung — Product Line Alpha
## Method: Vollkostenrechnung | Period: FY2025 | Currency: EUR

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 1. Kostenartenrechnung (Cost Types)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Kostenart               | EUR '000 | % of Total | Fix/Var  |
|-------------------------|----------|------------|----------|
| Materialeinzelkosten    | 2,800    | 35.0%      | Variable |
| Materialgemeinkosten    | 420      | 5.3%       | Mixed    |
| Fertigungseinzelkosten  | 1,200    | 15.0%      | Variable |
| Fertigungsgemeinkosten  | 960      | 12.0%      | Fixed    |
| Verwaltungsgemeinkosten | 800      | 10.0%      | Fixed    |
| Vertriebsgemeinkosten   | 640      | 8.0%       | Mixed    |
| Abschreibungen          | 480      | 6.0%       | Fixed    |
| Sonstige Kosten         | 700      | 8.7%       | Mixed    |
| **Gesamtkosten**        |**8,000** |**100.0%**  |          |

Variable costs: EUR 4,600K (57.5%)
Fixed costs: EUR 3,400K (42.5%)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 2. Kostenstellenrechnung (BAB — excerpt)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Kostenstelle     | Primär  | Umlage  | Gesamt  | Zuschlagssatz |
|------------------|---------|---------|---------|---------------|
| Material         | 320     | 100     | 420     | 15.0%         |
| Fertigung        | 780     | 180     | 960     | 80.0%         |
| Verwaltung       | 650     | 150     | 800     | 10.0%         |
| Vertrieb         | 540     | 100     | 640     | 8.0%          |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 3. Kostenträgerstückrechnung (per Unit)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Production volume: 50,000 units

| Kalkulation                | EUR/Unit | Calculation              |
|----------------------------|----------|--------------------------|
| Materialeinzelkosten       | 56.00    | Direct material          |
| + Materialgemeinkosten     | 8.40     | 15.0% Zuschlag           |
| = Materialkosten           | 64.40    |                          |
| Fertigungseinzelkosten     | 24.00    | Direct labor             |
| + Fertigungsgemeinkosten   | 19.20    | 80.0% Zuschlag           |
| = Fertigungskosten         | 43.20    |                          |
| = **Herstellkosten**       |**107.60**|                          |
| + Verwaltungsgemeinkosten  | 10.76    | 10.0% of Herstellkosten  |
| + Vertriebsgemeinkosten    | 8.61     | 8.0% of Herstellkosten   |
| = **Selbstkosten**         |**126.97**|                          |
| + Gewinnzuschlag (12%)     | 15.24    |                          |
| = **Angebotspreis (netto)**|**142.21**|                          |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 4. Deckungsbeitragsrechnung (Contribution Margin)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Stufe              | EUR/Unit | EUR '000  | Margin %  |
|---------------------|---------|-----------|-----------|
| Erlös (Revenue)     | 145.00  | 7,250     | 100.0%    |
| − Variable Kosten   | (92.00) | (4,600)   |           |
| = **DB I**          |**53.00**|**2,650**  | **36.6%** |
| − Produktfixkosten  | (12.80) | (640)     |           |
| = **DB II**         |**40.20**|**2,010**  | **27.7%** |
| − Bereichsfixkosten | (18.40) | (920)     |           |
| = **DB III**        |**21.80**|**1,090**  | **15.0%** |
| − Unternehmensfixk. | (14.60) | (730)     |           |
| = **Betriebsergebnis**|**7.20**|**360**   | **5.0%**  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 5. Break-Even Analyse
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Break-even volume: 3,400K / 53.00 = 64,151 units
Break-even revenue: EUR 9,302K
Current volume: 50,000 units — BELOW BREAK-EVEN on full-cost basis

⚠ Product line is profitable on DB I and DB II basis but does not cover
full allocated fixed costs. Decision: maintain if DB II positive and
strategic value exists. Review fixed cost allocation methodology.
```

## Related Agents

- **controller** — Primary agent for Kostenrechnung and cost analysis
- **fpa-analyst** — For budget integration and forecasting
- **cfo-advisor** — For strategic cost structure decisions
