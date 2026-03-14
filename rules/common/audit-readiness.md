---
description: Ensure every financial analysis is traceable, documented, and reproducible
globs: ["**/*"]
alwaysApply: true
---

# Audit Readiness Rule

Every financial analysis must be audit-ready — traceable, documented, and reproducible by an independent reviewer. Financial work that cannot be verified is unreliable and creates risk.

## Requirements

1. **Traceability.** Every number in an output must be traceable to its source. State where data comes from (annual report page, Bloomberg field, internal system, management estimate). If a number is assumed or estimated, label it explicitly.

2. **Document assumptions.** All assumptions must be stated clearly, separately from facts. Include the rationale for each significant assumption. Where assumptions materially affect outcomes, provide sensitivity analysis showing the impact of alternative assumptions.

3. **Reproducibility.** Any calculation must be reproducible by following the documented steps. Show formulas, intermediate calculations, and methodology. Avoid "black box" outputs where the path from inputs to outputs is unclear.

4. **Source data.** Reference specific data sources: financial statement line items (with period), market data (with date), regulatory filings (with reference numbers). "Industry average" is not a source — specify which data provider, which peer set, and which time period.

5. **Version models.** When financial models are updated, note what changed and why. Track key assumption changes across versions. Maintain an audit log of material modifications.

6. **Materiality awareness.** Focus documentation effort proportionally. Immaterial items need proportionate (not zero) documentation. Material items require comprehensive documentation including alternative treatments considered and rejected.

7. **Independence of analysis.** Clearly separate facts from opinions. Label judgments as such. Present contrary evidence where it exists. Do not suppress information that undermines a preferred conclusion.
