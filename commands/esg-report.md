---
description: Perform ESG analysis and generate sustainability reporting
agent: esg-analyst
arguments:
  - name: entity
    description: Company or fund name
    required: true
  - name: framework
    description: Reporting framework (gri, sasb, tcfd, csrd, sfdr, all)
    default: csrd
  - name: scope
    description: Analysis scope (environmental, social, governance, full)
    default: full
---

# /esg-report — ESG Analysis and Reporting

## What This Command Does

Performs ESG (Environmental, Social, Governance) analysis and generates sustainability reporting aligned with major frameworks. Assesses ESG risks, scores performance against benchmarks, identifies improvement areas, and produces disclosure-ready content for regulatory and voluntary reporting.

## When to Use

- Annual sustainability report preparation
- CSRD compliance (EU mandatory from 2024+)
- SFDR fund-level reporting (Article 6/8/9)
- TCFD climate risk disclosure
- ESG due diligence for investments
- Board ESG governance reporting

## How It Works

1. **Materiality Assessment**: Identifies material ESG topics through double materiality lens
2. **Data Collection**: Maps available ESG data against framework requirements
3. **Scoring**: Rates performance on each material topic (1-5 scale)
4. **Gap Analysis**: Identifies disclosure and performance gaps against framework requirements
5. **Risk Assessment**: Maps ESG risks to financial impact (transition risks, physical risks)
6. **Report Generation**: Produces framework-aligned disclosure content

## Example Usage

**Input:**
```
/esg-report entity:"NordPack Industries" framework:csrd scope:full
```

**Output:**
```
# ESG Report — NordPack Industries
## Framework: CSRD/ESRS | Scope: Full | Date: 2026-03-14

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Double Materiality Assessment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| ESRS Topic              | Impact Mat. | Financial Mat. | Overall   |
|-------------------------|-------------|----------------|-----------|
| E1: Climate change      | High        | High           | Material  |
| E2: Pollution           | Medium      | Medium         | Material  |
| E3: Water               | Low         | Low            | Not material |
| E5: Resource use        | High        | Medium         | Material  |
| S1: Own workforce       | Medium      | Medium         | Material  |
| S2: Value chain workers | Medium      | Low            | Borderline|
| G1: Business conduct    | Medium      | High           | Material  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Environmental (E)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### E1: Climate Change
| Metric                       | 2024   | 2025   | Target 2030 | Status  |
|------------------------------|--------|--------|-------------|---------|
| Scope 1 emissions (tCO2e)    | 12,500 | 11,800 | 7,500       | ↗ On track |
| Scope 2 emissions (tCO2e)    | 8,200  | 6,100  | 2,000       | ↗ On track |
| Scope 3 emissions (tCO2e)    | 45,000 | 44,200 | 30,000      | → Needs work |
| Energy intensity (MWh/EUR M) | 85     | 78     | 50          | ↗ On track |
| Renewable energy share       | 42%    | 58%    | 100%        | ↗ On track |

Transition risk: Medium — carbon pricing exposure EUR 1.2M/yr at EUR 100/t
Physical risk: Low — no facilities in high-risk climate zones

### E5: Resource Use & Circular Economy
| Metric                    | 2024   | 2025   | Target 2030 |
|---------------------------|--------|--------|-------------|
| Recycled input materials  | 35%    | 42%    | 75%         |
| Waste to landfill (tonnes)| 2,800  | 2,200  | 500         |
| Packaging recyclability   | 68%    | 75%    | 95%         |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Social (S)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### S1: Own Workforce
| Metric                    | 2024   | 2025   | Target     |
|---------------------------|--------|--------|------------|
| Headcount                 | 1,250  | 1,320  | —          |
| Gender diversity (mgmt)   | 28%    | 32%    | 40% by '28 |
| Pay gap (adjusted)        | 4.2%   | 3.1%   | < 2% by '27|
| LTIR (injury rate)        | 2.8    | 2.1    | < 1.5      |
| Training hours/employee   | 24     | 28     | 40         |
| Employee turnover         | 14%    | 12%    | < 10%      |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Governance (G)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### G1: Business Conduct
| Area                      | Status     | Comment                     |
|---------------------------|------------|-----------------------------|
| Anti-corruption policy    | ✓ In place | Last updated Q4 2025        |
| Whistleblower mechanism   | ✓ In place | EU Directive compliant      |
| Supplier code of conduct  | ⚠ Partial  | 72% of suppliers signed     |
| Board ESG oversight       | ✓ In place | Sustainability committee    |
| ESG-linked compensation   | ⚠ Partial  | CEO only — expand to C-suite|

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## CSRD Readiness Score
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| ESRS Standard | Readiness | Key Gap                        |
|---------------|-----------|--------------------------------|
| ESRS 2 (General) | 75%    | Value chain mapping incomplete |
| ESRS E1       | 80%       | Scope 3 methodology needs work |
| ESRS E5       | 65%       | Circular economy targets weak  |
| ESRS S1       | 70%       | Pay equity disclosure gaps     |
| ESRS G1       | 60%       | Supply chain due diligence     |

Overall readiness: 70% — on track for FY2026 mandatory reporting.

### Priority Actions
1. Complete Scope 3 emissions inventory (GHG Protocol)
2. Expand supplier code of conduct coverage to 95%
3. Link ESG KPIs to executive compensation across C-suite
4. Establish circular economy targets with quantified milestones
```

## Related Agents

- **esg-analyst** — Primary agent for ESG analysis and reporting
- **compliance-officer** — For CSRD/SFDR regulatory compliance
- **auditor** — For ESG assurance readiness
