# Accounting and Audit Firm Setup

This file configures Claude Code for an accounting and audit firm handling multi-client engagements, IFRS/HGB compliance, and tax advisory.

## Team Focus

- Financial statement audits (IFRS, HGB, US GAAP)
- Multi-client engagement management
- Tax advisory and compliance (German and international)
- Accounting policy advisory and standard implementation
- Internal control assessment and SOX compliance
- Regulatory compliance reviews (AML/KYC, Basel III, MaRisk)

## Key Commands

```
/audit-checklist client:"MittelstandCo GmbH" standard:HGB scope:statutory
```
Generate a comprehensive audit checklist for a statutory audit under HGB. Covers all material balance sheet and P&L accounts, key assertions, and required audit procedures. Tracks completion status per area.

```
/tax-planning client:"Holding AG" type:restructuring jurisdiction:DE
```
Develop a tax planning strategy for corporate restructuring. Covers trade tax (Gewerbesteuer), corporate income tax (KSt), withholding tax, transfer pricing, and VAT implications.

```
/compliance-check entity:"Bank AG" framework:basel-iii
```
Run a regulatory compliance assessment against Basel III requirements. Covers capital adequacy, liquidity ratios, leverage, and buffer compliance. Identifies gaps and remediation actions.

## Recommended Agents

- **auditor** — Financial statement audit execution, risk assessment, and substantive procedures
- **accounting-specialist** — IFRS, GAAP, and HGB accounting policy advisory
- **tax-specialist** — German and international tax planning, compliance, and optimization
- **compliance-officer** — AML/KYC, Basel III, SOX, and MaRisk compliance assessment

## Typical Workflow

### Audit Engagement
1. `/audit-checklist` — Plan the audit and define scope, materiality, and risk areas
2. `/compliance-check` — Assess internal controls and regulatory compliance
3. Use the **auditor** agent for substantive testing and analytical procedures
4. Use the **accounting-specialist** agent for complex accounting treatment questions
5. `/ratio-analysis` — Perform analytical review of financial statements
6. Document findings using the audit mode context for proper evidence standards

### Tax Advisory Engagement
1. `/tax-planning` — Develop the tax strategy and quantify savings
2. Use the **tax-specialist** agent for technical tax questions and ruling applications
3. `/financial-model` — Model the after-tax impact of proposed structures
4. `/compliance-check` — Verify the structure complies with applicable regulations

### Multi-Client Management
- Maintain separate workspaces per client for confidentiality
- Apply the appropriate accounting standard per client (IFRS, HGB, US GAAP)
- Track engagement deadlines and regulatory filing dates
- Use the memory MCP server to store client-specific context across sessions

## Standards

- Audits follow ISA (International Standards on Auditing) or IDW PS (German audit standards)
- HGB compliance follows BilRUG and applicable BilMoG provisions
- Tax work follows AO (Abgabenordnung), EStG, KStG, GewStG, and applicable DBA treaties
- All work documented to the standard of an experienced professional reviewer
- Client confidentiality maintained at all times — no cross-client data contamination
