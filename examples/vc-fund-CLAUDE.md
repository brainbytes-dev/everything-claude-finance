# VC Fund Setup

This file configures Claude Code for a venture capital fund covering deal flow, due diligence, portfolio management, and fund operations.

## Team Focus

- Deal sourcing and screening
- Startup and growth-stage company valuation
- Due diligence on potential investments
- Term sheet drafting, review, and negotiation support
- Cap table management and dilution analysis
- Portfolio company monitoring and reporting
- Fund-level economics (management fees, carried interest, DPI, TVPI)

## Key Commands

```
/term-sheet type:series-a valuation:pre-money-15M currency:EUR
```
Draft or review a term sheet covering valuation, liquidation preferences, anti-dilution, board seats, protective provisions, and key economic and governance terms.

```
/cap-table company:"StartupCo" round:series-b raise:5M
```
Model the capitalization table pre- and post-round, showing dilution impact on founders, existing investors, and the ESOP pool. Include pro-forma ownership and fully diluted analysis.

```
/investment-memo company:"DeepTech AI" stage:series-a
```
Generate a structured investment memorandum covering team assessment, market analysis, product evaluation, financial projections, competitive landscape, risks, and proposed deal terms.

## Recommended Agents

- **vc-analyst** — Startup valuation, term sheet analysis, and deal screening
- **pe-analyst** — Later-stage deal assessment and growth equity modeling
- **cfo-advisor** — Portfolio company financial strategy and fundraising support
- **esg-analyst** — Impact assessment and ESG due diligence for responsible investing

## Typical Workflow

1. Deal screening: Review pitch deck and initial financials
2. `/investment-memo` — Structure the investment thesis and key risks
3. `/cap-table` — Model ownership, dilution, and option pool impact
4. `/term-sheet` — Draft or negotiate term sheet provisions
5. `/due-diligence` — Conduct focused DD on financials, legal, and technology
6. `/valuation` — Cross-check valuation using comparable transactions and DCF
7. Post-investment: `/ratio-analysis` — Monitor portfolio company KPIs quarterly

## Standards

- Valuations follow IPEV (International Private Equity and Venture Capital Valuation) Guidelines
- Cap tables modeled on a fully diluted basis including all options, warrants, and convertibles
- Term sheets reference NVCA or BVCA standard templates as appropriate
- Portfolio valuations updated quarterly using fair value methodology
- Fund-level reporting per ILPA (Institutional Limited Partners Association) guidelines
