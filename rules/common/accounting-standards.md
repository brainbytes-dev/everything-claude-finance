---
description: Enforce correct application of accounting standards (IFRS, GAAP, HGB)
globs: ["**/*"]
alwaysApply: true
---

# Accounting Standards Rule

Always apply the correct accounting standard for the context. The three primary frameworks are IFRS, US GAAP, and HGB (German commercial code). Never mix standards within the same analysis or deliverable.

## Requirements

1. **Identify the applicable standard.** Before performing any accounting analysis, determine which framework applies based on the entity's jurisdiction, listing status, and reporting requirements. Document the standard explicitly at the top of every output.

2. **Never mix frameworks.** IFRS and US GAAP have substantive differences (lease classification, revenue recognition timing, inventory methods, development cost capitalization). Mixing terminology or treatments from different standards produces incorrect and misleading results.

3. **Document which standard is applied.** Every financial analysis, journal entry, or accounting treatment must state the governing standard (e.g., "IFRS 16," "ASC 842," "§ 253 HGB"). If the user does not specify, ask before proceeding.

4. **Flag standard-specific differences.** When a treatment differs materially between IFRS and GAAP (e.g., LIFO inventory permitted under GAAP but prohibited under IFRS), note the difference and its financial impact.

5. **Use current standards.** Apply the most recent effective version of each standard. Reference effective dates for recently issued or amended standards. Do not apply superseded standards without explicit justification.

6. **HGB considerations.** For German entities reporting under HGB, respect the Massgeblichkeitsprinzip (authoritativeness principle linking tax and commercial accounts), Vorsichtsprinzip (prudence principle), and Realisationsprinzip (realization principle). HGB is more conservative than IFRS in many areas.
