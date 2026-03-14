---
description: Develop tax optimization strategies across jurisdictions
agent: tax-specialist
arguments:
  - name: entity
    description: Company or group name
    required: true
  - name: jurisdiction
    description: Primary tax jurisdiction (US, DE, UK, CH, multi)
    required: true
  - name: focus
    description: Focus area (corporate, transfer-pricing, restructuring, compliance, vat)
    default: corporate
---

# /tax-planning — Tax Optimization Strategy

## What This Command Does

Develops structured tax planning strategies considering applicable tax codes, treaty networks, transfer pricing regulations, and anti-avoidance rules. Identifies legitimate optimization opportunities while maintaining full compliance. Documents risks, savings estimates, and implementation steps.

## When to Use

- Annual tax planning and provision review
- Cross-border transaction structuring
- Transfer pricing policy design
- Corporate restructuring with tax implications
- M&A tax due diligence and structuring
- VAT/GST optimization
- Tax-efficient repatriation of profits

## How It Works

1. **Current State Analysis**: Maps existing tax structure, effective rates, and pain points
2. **Opportunity Identification**: Screens for optimization levers — entity structure, financing, IP location, treaty benefits, incentives
3. **Regulatory Check**: Validates against BEPS, MLI, ATAD, local anti-avoidance rules
4. **Quantification**: Estimates tax savings with implementation costs and risk-adjusted NPV
5. **Implementation Roadmap**: Step-by-step plan with timeline, approvals needed, and documentation requirements
6. **Risk Assessment**: Maps each strategy to audit risk and reputational risk levels

## Example Usage

**Input:**
```
/tax-planning entity:"EuroTech Group" jurisdiction:DE focus:corporate
```

**Output:**
```
# Tax Planning — EuroTech Group
## Jurisdiction: Germany (KStG/GewStG/UStG) | Focus: Corporate Tax

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Current Tax Position
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Item                          | Current     | Benchmark    |
|-------------------------------|-------------|--------------|
| Statutory rate (KSt+GewSt+SolZ)| 30.2%     | 30.2%        |
| Effective tax rate (ETR)       | 33.8%      | Industry: 28% |
| Cash tax rate                  | 31.5%      | —            |
| ETR gap driver                 | Non-deductible expenses, timing diffs |

[Finding: ETR 5.6pp above industry — optimization potential identified]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Optimization Opportunities
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### 1. R&D Tax Incentive (Forschungszulage)
| Aspect          | Detail                                     |
|-----------------|---------------------------------------------|
| Opportunity     | Forschungszulagengesetz — 25% on R&D costs  |
| Estimated benefit | EUR 1.2M annually                         |
| Risk level      | Low — well-established incentive            |
| Implementation  | File application with BSFZ, 4-6 weeks      |
| Status          | Currently not utilized                      |

### 2. Trade Tax (Gewerbesteuer) Optimization
| Aspect          | Detail                                     |
|-----------------|---------------------------------------------|
| Opportunity     | Review Hebesatz — consider entity relocation |
| Estimated benefit | EUR 300K annually (lower Hebesatz municipality) |
| Risk level      | Medium — operational disruption possible    |
| Implementation  | 6-12 months, requires management approval   |

### 3. Interest Deduction Optimization (Zinsschranke)
| Aspect          | Detail                                     |
|-----------------|---------------------------------------------|
| Opportunity     | Restructure intercompany loans within 30% EBITDA limit |
| Estimated benefit | EUR 450K (currently losing EUR 1.5M deductions) |
| Risk level      | Medium — requires proper documentation      |
| BEPS compliance | Aligned with BEPS Action 4                  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Savings Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Strategy         | Annual Savings | Setup Cost | Payback  | Risk  |
|------------------|---------------|------------|----------|-------|
| R&D incentive    | EUR 1,200K    | EUR 50K    | < 1 month| Low   |
| Trade tax optim. | EUR 300K      | EUR 200K   | 8 months | Medium|
| Interest deduct. | EUR 450K      | EUR 80K    | 2 months | Medium|
| **Total**        | **EUR 1,950K**| **EUR 330K**|         |       |

Projected ETR reduction: 33.8% → 29.1% (below industry benchmark)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Compliance Warnings
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠ All strategies must comply with AStG (Außensteuergesetz)
⚠ Transfer pricing documentation per GAufzV required
⚠ DAC6 reporting obligation for cross-border arrangements
⚠ Substance requirements must be maintained in all jurisdictions
```

## Related Agents

- **tax-specialist** — Primary agent for tax strategy
- **controller** — For tax provision accounting (IAS 12 / ASC 740)
- **compliance-officer** — For regulatory reporting obligations
