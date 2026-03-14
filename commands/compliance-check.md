---
description: Perform regulatory compliance review across financial regulations
agent: compliance-officer
arguments:
  - name: entity
    description: Entity or business activity to review
    required: true
  - name: regulation
    description: Regulation focus (aml-kyc, sox, basel, mifid, gdpr, maerisk, full)
    default: full
  - name: jurisdiction
    description: Primary jurisdiction (US, EU, DE, UK, CH)
    default: EU
---

# /compliance-check — Compliance Review

## What This Command Does

Conducts a structured regulatory compliance review against applicable financial regulations. Identifies gaps, assesses risk exposure, and provides remediation recommendations with priority rankings. Covers AML/KYC, SOX, Basel III/IV, MiFID II, MaRisk, GDPR (financial data), and sector-specific regulations.

## When to Use

- Periodic compliance health checks
- Pre-regulatory examination preparation
- New product or service compliance assessment
- Post-acquisition compliance integration
- Regulatory change impact analysis
- Board compliance reporting

## How It Works

1. **Regulatory Mapping**: Identifies all applicable regulations based on entity type, activities, and jurisdiction
2. **Control Assessment**: Evaluates existing controls against regulatory requirements
3. **Gap Analysis**: Identifies compliance gaps with severity classification
4. **Risk Scoring**: Assigns likelihood and impact scores to each gap
5. **Remediation Plan**: Proposes corrective actions with timelines and resource estimates
6. **Monitoring Framework**: Defines ongoing compliance monitoring KPIs

## Example Usage

**Input:**
```
/compliance-check entity:"Alpine Capital Partners" regulation:aml-kyc jurisdiction:EU
```

**Output:**
```
# Compliance Review — Alpine Capital Partners
## Focus: AML/KYC | Jurisdiction: EU (AMLD6) | Date: 2026-03-14

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Regulatory Framework
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Applicable regulations:
- EU 6th Anti-Money Laundering Directive (AMLD6)
- EU Regulation 2024/1624 (AML Regulation — AMLR)
- National implementation (varies by member state)
- FATF Recommendations (global standard)
- EBA Guidelines on AML/CFT (EBA/GL/2021/02)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Compliance Assessment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Requirement                    | Status     | Gap Description              |
|--------------------------------|------------|------------------------------|
| AML/CFT risk assessment        | ⚠ Partial  | Last updated 18 months ago   |
| Customer due diligence (CDD)   | ✓ Adequate | Procedures documented        |
| Enhanced due diligence (EDD)   | ⚠ Partial  | PEP screening gaps           |
| Ongoing monitoring             | 🔴 Gap     | No automated transaction monitoring |
| Suspicious activity reporting  | ✓ Adequate | SAR procedures in place      |
| Record keeping                 | ✓ Adequate | 5-year retention confirmed   |
| Staff training                 | ⚠ Partial  | Training not annual          |
| Beneficial ownership           | ⚠ Partial  | UBO verification incomplete for 12% |
| Sanctions screening            | ✓ Adequate | Real-time screening active   |
| MLRO appointment               | ✓ Adequate | Designated officer in place  |

Overall Score: 62/100 — NEEDS IMPROVEMENT

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Critical Gaps
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### GAP-001: No Automated Transaction Monitoring (CRITICAL)
- Requirement: AMLD6 Art. 11 — ongoing monitoring of business relationships
- Current state: Manual review of transactions > EUR 15K only
- Risk: Failure to detect structured transactions below threshold
- Regulatory consequence: Potential fine up to EUR 5M or 10% of turnover
- Remediation: Implement automated TM system (est. EUR 150K, 4 months)

### GAP-002: Stale Risk Assessment (HIGH)
- Requirement: AMLD6 Art. 8 — risk assessment must be current
- Current state: Last formal assessment dated September 2024
- Risk: Risk appetite not aligned to current threat landscape
- Remediation: Commission updated firm-wide risk assessment (6 weeks)

### GAP-003: PEP Screening Incomplete (HIGH)
- Requirement: AMLD6 Art. 20-24 — enhanced measures for PEPs
- Current state: Initial screening only — no ongoing re-screening
- Risk: Existing clients acquiring PEP status go undetected
- Remediation: Enable continuous PEP monitoring in screening tool (2 weeks)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Remediation Roadmap
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Priority | Action                    | Owner | Deadline   | Cost Est. |
|----------|---------------------------|-------|------------|-----------|
| 1        | Update risk assessment    | MLRO  | 2026-04-30 | EUR 25K   |
| 2        | Enable PEP re-screening   | Ops   | 2026-04-15 | EUR 5K    |
| 3        | Implement TM system       | IT    | 2026-07-31 | EUR 150K  |
| 4        | Annual training program   | HR    | 2026-05-31 | EUR 10K   |
| 5        | UBO verification cleanup  | Ops   | 2026-05-15 | EUR 8K    |

Total remediation investment: EUR 198K
```

## Related Agents

- **compliance-officer** — Primary agent for regulatory compliance
- **auditor** — For compliance audit testing
- **cfo-advisor** — For compliance investment prioritization
