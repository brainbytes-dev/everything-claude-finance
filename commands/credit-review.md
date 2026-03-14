---
description: Perform credit analysis and risk rating for borrowers or counterparties
agent: credit-analyst
arguments:
  - name: borrower
    description: Borrower or counterparty name
    required: true
  - name: facility
    description: Facility type (term-loan, revolver, bond, trade-credit)
    default: term-loan
  - name: amount
    description: Facility amount requested
    required: false
---

# /credit-review — Credit Analysis

## What This Command Does

Performs a comprehensive credit analysis covering financial strength, cash flow adequacy, collateral, industry risk, and management quality. Produces an internal credit rating, risk assessment, and facility recommendation with proposed terms and covenants.

## When to Use

- New loan origination or credit facility request
- Annual credit review for existing borrowers
- Counterparty risk assessment for trading
- Bond credit analysis for fixed income investing
- Trade credit evaluation for suppliers/customers
- Acquisition financing assessment

## How It Works

1. **Financial Analysis**: Leverage ratios, coverage ratios, liquidity, profitability trends
2. **Cash Flow Assessment**: Sources and uses, debt service coverage, free cash flow generation
3. **Industry & Market**: Sector risk, competitive position, cyclicality exposure
4. **Management & Governance**: Track record, strategy credibility, governance quality
5. **Collateral Analysis**: Asset coverage, liquidation values, priority structure
6. **Rating Assignment**: Internal rating based on quantitative scorecard and qualitative overlay
7. **Facility Structuring**: Recommended terms, pricing, covenants, and conditions

## Example Usage

**Input:**
```
/credit-review borrower:"MedTech Solutions Inc." facility:term-loan amount:50000000
```

**Output:**
```
# Credit Review — MedTech Solutions Inc.
## Facility: Term Loan USD 50M | Review Date: 2026-03-14

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Credit Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Item                    | Assessment                              |
|-------------------------|-----------------------------------------|
| Internal Rating         | BB+ (Investment Grade Borderline)       |
| Recommendation          | APPROVE with enhanced covenants         |
| Risk Trend              | Stable                                  |
| Industry Risk           | Moderate (healthcare equipment)         |
| Financial Risk          | Moderate-High (leveraged post-acquisition) |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Financial Ratio Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Ratio                    | 2024A | 2025A | Covenant | Status |
|--------------------------|-------|-------|----------|--------|
| Net Debt / EBITDA        | 3.8x  | 3.2x  | ≤ 4.0x   | ✓ Pass |
| Interest Coverage (EBITDA)| 4.2x | 4.8x  | ≥ 3.0x   | ✓ Pass |
| DSCR                     | 1.35x | 1.52x | ≥ 1.20x  | ✓ Pass |
| Current Ratio            | 1.15  | 1.22  | ≥ 1.00   | ✓ Pass |
| FCF / Total Debt         | 8.5%  | 11.2% | —        | Adequate |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Key Risks
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Risk Factor              | Level    | Mitigation                        |
|--------------------------|----------|-----------------------------------|
| Customer concentration   | High     | Top 3 = 42% of revenue. Diversifying. |
| Regulatory (FDA)         | Moderate | Strong compliance track record    |
| Technology obsolescence  | Moderate | R&D spend at 12% of revenue       |
| FX exposure              | Low      | 85% USD-denominated revenue       |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Recommended Terms
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Term           | Recommendation                          |
|----------------|-----------------------------------------|
| Amount         | USD 50M                                 |
| Tenor          | 5 years, amortizing (quarterly)         |
| Pricing        | SOFR + 275 bps                          |
| Amortization   | 1% per quarter (20% total)              |
| Security       | First lien on all assets                |
| Financial covs | Net Debt/EBITDA ≤ 4.0x, DSCR ≥ 1.20x  |
| Reporting      | Quarterly financials, annual audited    |

### Approval: Recommended for Credit Committee review.
```

## Related Agents

- **credit-analyst** — Primary agent for credit analysis
- **cfo-advisor** — For borrower-side financing strategy
- **compliance-officer** — For regulatory lending requirements
