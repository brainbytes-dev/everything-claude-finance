# Investment Banking Team Setup

This file configures Claude Code for an investment banking team covering M&A advisory, valuation, pitch books, and deal execution.

## Team Focus

- Mergers & Acquisitions (buy-side and sell-side advisory)
- Company valuations (DCF, comparable companies, precedent transactions, LBO)
- Pitch book creation for client presentations and deal marketing
- Due diligence coordination and findings analysis
- LBO modeling for sponsor-backed transactions
- Fairness opinions and board presentations

## Key Commands

```
/valuation company:"Target AG" method:all currency:EUR
```
Run a full valuation using DCF, trading comps, and precedent transactions. Produces a football field summary with sensitivity tables.

```
/pitch-book type:sell-side sector:technology
```
Generate pitch book sections including market overview, company positioning, valuation summary, and process recommendations.

```
/due-diligence type:financial scope:full
```
Create a comprehensive due diligence checklist covering financial, tax, legal, commercial, and operational areas. Track findings and flag deal-breakers.

```
/lbo-model company:"Target GmbH" entry-multiple:8.5x leverage:5.0x
```
Build an LBO model with sources & uses, debt schedule, returns analysis (IRR, MOIC), and sensitivity on entry/exit multiples and leverage.

## Recommended Agents

- **investment-banker** — Primary agent for deal execution, valuation, and pitch materials
- **ma-analyst** — Deep-dive M&A analysis, synergy estimation, and integration planning
- **pe-analyst** — LBO modeling, sponsor returns analysis, and portfolio company assessment
- **cfo-advisor** — Capital structure advice, financing strategy, and board-level presentations

## Typical Workflow

1. Receive mandate or pitch opportunity
2. `/valuation` — Establish preliminary valuation range
3. `/pitch-book` — Prepare client presentation materials
4. `/due-diligence` — Structure the DD process and track workstreams
5. `/lbo-model` — Model sponsor economics (if relevant)
6. `/financial-model` — Build or refine the detailed operating model
7. `/scenario-plan` — Stress-test the deal under multiple scenarios

## Standards

- Valuation outputs in the client's reporting currency
- IFRS or US GAAP basis depending on target jurisdiction
- All assumptions documented and sourced
- Sensitivity tables on WACC, terminal growth, and exit multiples
- Precedent transactions filtered for relevance (sector, size, geography, timing)
