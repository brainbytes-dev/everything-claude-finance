# Everything Claude Finance -- The Complete Guide

> From journal entries to M&A closings. This guide covers foundations, advanced patterns, team setups, and every command at your disposal.

---

## Table of Contents

- [Part 1: Foundations](#part-1-foundations)
- [Part 2: Advanced Patterns](#part-2-advanced-patterns)
- [Part 3: Setup for Your Team](#part-3-setup-for-your-team)
- [Part 4: Quick Reference](#part-4-quick-reference)

---

# Part 1: Foundations

## What Is Everything Claude Finance?

Everything Claude Finance transforms Claude Code into a complete finance workstation. It provides **70+ skills** organized across 14 domains, **20 specialized agents** that collaborate on complex workflows, and **22 slash commands** for instant access to common operations.

The system is designed around a simple principle: **finance is too specialized for a single prompt.** By decomposing finance into distinct disciplines -- each with its own agent, skills, and context -- you get expert-level output whether you are building a DCF, running an audit, or structuring a deal.

## Skills

Skills are the atomic building blocks. Each skill is a focused prompt template that gives Claude deep expertise in a narrow domain.

### How Skills Work

```
User: /valuation "DCF for SaaS company, $50M ARR"

Claude activates:
  - skill: dcf-valuation (core valuation)
  - skill: revenue-forecasting (revenue build)
  - skill: comparable-analysis (market check)
  - skill: scenario-planning (sensitivity)
```

Skills are grouped into 14 categories:

| Category | Count | Focus |
|----------|-------|-------|
| Investment Banking | 6 | DCF, comps, M&A, deal structuring |
| FP&A | 5 | Budgeting, forecasting, variance analysis |
| Accounting | 7 | GAAP/IFRS standards, consolidation, rev rec |
| Tax | 4 | Provision, transfer pricing, structuring |
| Credit | 3 | Scoring, debt capacity, distressed |
| VC & PE | 5 | Startup valuation, LBO, cap tables |
| Economics | 5 | Macro, micro, econometrics, policy |
| BWL | 4 | Strategy, business plans, org design |
| Controlling | 2 | Cost accounting, management reporting |
| Compliance | 4 | AML/KYC, SOX, regulatory reporting |
| Equity Research | 2 | Earnings models, sector analysis |
| Wealth Management | 2 | Financial planning, estate planning |
| Treasury | 1 | Cash management, liquidity |
| Insurance | 1 | Risk assessment, coverage analysis |

### Writing Effective Skill Prompts

When contributing a new skill, follow this structure:

```markdown
---
name: your-skill-name
category: accounting
version: 1.0.0
---

# Skill Name

## Context
When this skill is activated and why.

## Standards
Applicable standards (GAAP, IFRS, regulatory).

## Methodology
Step-by-step approach.

## Outputs
What the skill produces.

## Verification
How to verify accuracy.
```

## Agents

Agents are specialized personas that combine multiple skills with domain-specific reasoning. When you invoke an agent, Claude adopts that agent's expertise, communication style, and analytical framework.

### Agent Selection

The system automatically selects agents based on your query:

| Query Pattern | Agent Selected |
|--------------|----------------|
| "value this company..." | Investment Banker |
| "prepare financial statements..." | Accounting Expert |
| "what are the tax implications..." | Tax Strategist |
| "analyze the credit risk..." | Credit Analyst |
| "forecast GDP..." | Economist |
| "build an LBO model..." | PE Associate |

### Agent Collaboration

Agents hand off to each other. An M&A workflow:

```
1. Investment Banker   -> structures the deal, builds valuation
2. Accounting Expert   -> purchase price allocation, GAAP treatment
3. Tax Strategist      -> tax structure optimization
4. Compliance Officer  -> regulatory approvals, antitrust
5. FP&A Analyst       -> pro forma financial projections
```

## Hooks

Hooks automate quality gates in your finance workflow:

| Hook | Trigger | Action |
|------|---------|--------|
| `pre-output-accuracy-check` | Before any numerical output | Validates calculations, cross-checks totals |
| `post-analysis-compliance-flag` | After any analysis completes | Flags regulatory and compliance considerations |

### Example Hook Flow

```
User: /financial-statements "Q4 consolidation"

[Consolidation runs...]

Hook: pre-output-accuracy-check
  - Balance sheet balances: PASS (A = L + E)
  - Intercompany eliminations: PASS (net zero)
  - Cash flow reconciliation: PASS (matches BS delta)
  - Rounding check: PASS (< $1 variance)

Hook: post-analysis-compliance-flag
  - Revenue recognition: FLAG (review ASC 606 for new contracts)
  - Lease accounting: FLAG (3 new leases require ASC 842 analysis)

Result: Statements approved with compliance flags.
```

## Rules

Rules are always-on constraints that every agent respects:

1. **Accuracy First** -- Every calculation is verifiable and traceable.
2. **Standards Compliant** -- GAAP, IFRS, and relevant standards are followed.
3. **Regulatory Aware** -- Compliance implications are flagged proactively.
4. **Audit Ready** -- All outputs withstand audit scrutiny.
5. **Professional Skepticism** -- Assumptions are questioned, inputs validated.

## Contexts

Contexts provide persistent state across conversations:

| Context | Contents | Updated By |
|---------|----------|------------|
| `company-financials` | Historical P&L, BS, CF, KPIs | Accounting Expert |
| `deal-parameters` | Transaction terms, structure, timeline | Investment Banker |
| `regulatory-framework` | Applicable regs, jurisdictions | Compliance Officer |
| `market-data` | Comps, multiples, benchmarks | Equity Research |
| `tax-profile` | Entity structure, tax positions | Tax Strategist |

### Loading Context

```bash
# Load company financials before analysis
claude context add company-financials.json

# Load deal parameters for M&A work
claude context add deal-parameters.yaml
```

## MCPs (Model Context Protocols)

MCPs connect the finance system to external data and services:

| MCP | Purpose |
|-----|---------|
| Financial Data | Company filings, market data, economic indicators |
| Accounting System | GL data, trial balance, journal entries |
| Compliance DB | Regulatory requirements, filing deadlines |
| Document Store | Contracts, agreements, supporting documents |

---

# Part 2: Advanced Patterns

## Multi-Agent Workflows

### M&A Deal Workflow

The most complex workflow chains five agents through a full deal:

```
/merger-model "strategic acquisition of $100M revenue target"

Agent Chain:
1. Investment Banker
   - Preliminary valuation (DCF + comps)
   - Deal structure options
   - Synergy identification

2. Accounting Expert
   - Purchase price allocation
   - Goodwill calculation
   - Pro forma adjustments
   - ASC 805 compliance

3. Tax Strategist
   - Asset vs stock deal analysis
   - Tax-free reorganization eligibility
   - Transfer pricing implications
   - Deferred tax impact

4. Compliance Officer
   - Antitrust review (HSR filing)
   - Regulatory approval requirements
   - Material contract assignments
   - Change of control provisions

5. FP&A Analyst
   - Pro forma P&L integration
   - Synergy realization timeline
   - Working capital adjustment
   - EPS accretion/dilution
```

### LBO Analysis Workflow

```
/lbo-model "take-private, $500M EV, 5-year hold"

Agent Chain:
1. PE Associate
   - Sources and uses
   - Debt structure (senior, mezz, equity)
   - Operating assumptions
   - Returns sensitivity (IRR, MOIC)

2. Credit Analyst
   - Debt capacity analysis
   - Coverage ratio projections
   - Covenant compliance modeling
   - Rating agency perspective

3. Tax Strategist
   - Interest deductibility (Section 163(j))
   - Step-up benefits
   - Management incentive structuring

4. Restructuring Advisor
   - Downside scenario analysis
   - Liquidity stress test
   - Recovery waterfall
```

### Audit Workflow

```
/audit-plan "annual financial statement audit"

Agent Chain:
1. Audit Manager
   - Risk assessment and scoping
   - Materiality thresholds
   - Audit program design
   - Team assignments

2. Accounting Expert
   - Technical accounting review
   - Complex transaction analysis
   - Estimate validation

3. Compliance Officer
   - Internal control evaluation
   - SOX testing plan
   - Deficiency assessment

4. Controller
   - Management representation review
   - Adjusted vs unadjusted differences
   - Final reporting package
```

### Economic Analysis Workflow

```
/economic-analysis "impact of rate hikes on corporate earnings"

Agent Chain:
1. Economist
   - Macro framework and rate path
   - Sector sensitivity analysis
   - Historical precedent review

2. Equity Research Analyst
   - Earnings impact by sector
   - Margin pressure analysis
   - Winner/loser identification

3. FP&A Analyst
   - Corporate-level impact modeling
   - Interest expense sensitivity
   - Working capital effects
```

## Context Management for Finance

### Company Financials Pattern

```yaml
# company-financials.yaml
company: Acme Corp
fiscal_year_end: December
currency: USD
periods:
  - period: FY2025
    revenue: 150000000
    cogs: 90000000
    gross_profit: 60000000
    opex: 35000000
    ebitda: 25000000
    net_income: 15000000
    total_assets: 200000000
    total_debt: 50000000
    cash: 30000000
    shares_outstanding: 10000000
```

### Deal Parameters Pattern

```yaml
# deal-parameters.yaml
deal_name: "Project Atlas"
target: "TargetCo Inc."
enterprise_value: 500000000
consideration:
  cash_pct: 70
  stock_pct: 30
expected_synergies: 25000000
synergy_phase_in_years: 3
financing:
  revolver: 50000000
  term_loan: 200000000
  bonds: 100000000
  equity: 150000000
```

## Token Optimization

Finance queries can be token-heavy. Optimize with these patterns:

### 1. Specify the Standard

```bash
# Bad: Claude has to guess which standard
claude "how do I account for this lease?"

# Good: standard specified, scoped output
claude /financial-statements "new 5-year office lease, ASC 842, operating classification"
```

### 2. Use Commands, Not Open Prompts

```bash
# Bad: open-ended
claude "tell me about this company's finances"

# Good: specific command
claude /valuation "DCF, company X, using FY2025 actuals, 10% WACC, 3% terminal growth"
```

### 3. Chain Incrementally

```bash
# Build analysis step by step:
claude /valuation "DCF for TargetCo, $150M revenue"
# Review, then:
claude /merger-model "acquire TargetCo at 12x EBITDA"
# Review, then:
claude /tax-analysis "asset vs stock deal structure"
```

## Parallel Workflows

Run independent finance workstreams simultaneously:

```
Stream A: Valuation
  /valuation "DCF with 3 scenarios"
  /valuation "trading comps, peer group of 8"

Stream B: Due Diligence
  /financial-statements "quality of earnings, 3-year trend"
  /compliance-review "regulatory requirements by jurisdiction"

Stream C: Financing
  /credit-analysis "debt capacity for acquisition"
  /tax-analysis "optimal financing structure"

Combine:
  /deal-memo "synthesize all workstreams into investment memo"
```

---

# Part 3: Setup for Your Team

## Investment Banking Team

Analysts, associates, VPs working on live deals.

**Recommended setup:**

```bash
# Install the plugin
claude install-skill github:brainbytes-dev/everything-claude-finance

# Deal workflow
claude /valuation "preliminary DCF for pitch"
claude /comparable-analysis "trading comps, tech sector"
claude /pitch-book "management presentation for Series B"
```

**Key agents:** Investment Banker, Accounting Expert, Tax Strategist

**Focus skills:** DCF valuation, comps, merger models, pitch books

**Team workflow:**
1. Analyst: `/valuation` and `/comparable-analysis` for initial work
2. Associate: `/merger-model` for deal structuring
3. VP: `/deal-memo` for investment committee
4. MD: `/pitch-book` for client presentations

## Corporate Finance Team

FP&A, treasury, accounting, and controlling.

**Recommended setup:**

```bash
# Monthly close workflow
claude /financial-statements "month-end close, February 2026"
claude /variance-report "Feb actuals vs budget"
claude /revenue-model "Q1 revenue recognition review"
```

**Key agents:** FP&A Analyst, Controller, Accounting Expert, Treasury Analyst

**Focus skills:** Budgeting, variance analysis, financial statements, cash management

**Monthly cycle:**
1. Week 1: `/financial-statements` for month-end close
2. Week 2: `/variance-report` for management review
3. Week 3: `/budget` for forecast updates
4. Week 4: `/treasury-report` for cash planning

## VC Fund

Sourcing, evaluating, and managing startup investments.

**Recommended setup:**

```bash
# Deal evaluation
claude /valuation "pre-money valuation, Series A, $5M ARR"
claude /cap-table "post-Series A with 20% dilution"
claude /term-sheet "standard Series A terms"
```

**Key agents:** VC Analyst, Tax Strategist, Compliance Officer

**Focus skills:** Startup valuation, cap tables, term sheets, exit analysis

**Deal process:**
1. Screening: `/valuation` for quick assessment
2. Deep dive: `/financial-statements` review + `/revenue-model`
3. Structuring: `/term-sheet` + `/cap-table`
4. Closing: `/tax-analysis` + `/compliance-review`
5. Monitoring: `/kpi-dashboard` for portfolio companies

## Accounting Firm

Audit, tax, and advisory services for multiple clients.

**Recommended setup:**

```bash
# Client engagement workflow
claude /audit-plan "annual audit, manufacturing client"
claude /tax-analysis "corporate tax provision, multi-state"
claude /compliance-review "SOX 404 internal controls"
```

**Key agents:** Audit Manager, Accounting Expert, Tax Strategist, Compliance Officer

**Focus skills:** All accounting skills, tax provision, SOX compliance, internal controls

**Engagement workflow:**
1. Planning: `/audit-plan` for risk assessment and scoping
2. Fieldwork: `/financial-statements` review + `/compliance-review`
3. Tax: `/tax-analysis` for provision and returns
4. Reporting: `/deal-memo` for management letter
5. Advisory: `/cost-analysis` + `/process-optimization` for value-add

---

# Part 4: Quick Reference

## All Commands

| Command | Shortcut | Description |
|---------|----------|-------------|
| `/valuation` | `/val` | DCF, comps, or precedent transaction valuation |
| `/lbo-model` | `/lbo` | Leveraged buyout model |
| `/merger-model` | `/mm` | Accretion/dilution and synergy analysis |
| `/financial-statements` | `/fs` | Financial statement preparation or analysis |
| `/budget` | `/bud` | Operating budget construction |
| `/variance-report` | `/vr` | Actual vs budget variance analysis |
| `/tax-analysis` | `/tax` | Tax provision, planning, or compliance |
| `/credit-analysis` | `/crd` | Credit risk assessment |
| `/cap-table` | `/cap` | Cap table modeling |
| `/term-sheet` | `/ts` | Term sheet analysis |
| `/economic-analysis` | `/econ` | Macro or micro economic analysis |
| `/audit-plan` | `/aud` | Audit planning and controls |
| `/compliance-review` | `/comp` | Regulatory compliance assessment |
| `/equity-research` | `/er` | Company analysis and earnings |
| `/financial-plan` | `/fp` | Financial planning |
| `/cost-analysis` | `/cost` | Cost accounting and margins |
| `/revenue-model` | `/rev` | Revenue recognition and forecasting |
| `/deal-memo` | `/dm` | Investment or deal memorandum |
| `/restructuring` | `/rst` | Distressed analysis and turnaround |
| `/esg-report` | `/esg` | ESG and sustainability analysis |
| `/treasury-report` | `/tres` | Cash management and liquidity |
| `/pitch-book` | `/pb` | Pitch book creation |

## Agent Quick Reference

| Agent | Best For |
|-------|---------|
| Investment Banker | M&A, valuations, deal structuring |
| FP&A Analyst | Budgets, forecasts, variance analysis |
| Accounting Expert | GAAP/IFRS, financial statements, rev rec |
| Tax Strategist | Tax planning, provisions, transfer pricing |
| Credit Analyst | Credit risk, debt analysis, ratings |
| VC Analyst | Startup valuation, term sheets, cap tables |
| PE Associate | LBO models, portfolio company analysis |
| Economist | Macro/micro analysis, policy impact |
| BWL Strategist | Corporate strategy, business plans |
| Controller | Cost control, management reporting |
| Compliance Officer | AML/KYC, SOX, regulatory compliance |
| Equity Research Analyst | Earnings models, sector analysis |
| Wealth Manager | Financial planning, estate planning |
| Treasury Analyst | Cash management, FX, liquidity |
| Insurance Analyst | Risk assessment, coverage analysis |
| Audit Manager | Audit planning, internal controls |
| Real Estate Analyst | Property valuation, REIT analysis |
| ESG Analyst | Sustainability, ESG scoring |
| Restructuring Advisor | Distressed debt, turnarounds |
| Quantitative Analyst | Financial modeling, pricing |

## Key Skill Combos

| Goal | Skills to Combine |
|------|-------------------|
| M&A valuation | `dcf-valuation` + `comparable-analysis` + `merger-model` |
| Quarterly close | `financial-statement-prep` + `revenue-recognition` + `consolidation` |
| LBO analysis | `lbo-modeling` + `debt-capacity` + `exit-analysis` |
| Tax planning | `tax-provision` + `transfer-pricing` + `tax-structuring` |
| Startup evaluation | `startup-valuation` + `cap-table-management` + `term-sheet-analysis` |
| Economic outlook | `macro-analysis` + `econometric-modeling` + `policy-impact` |

---

<p align="center"><strong>Built for finance professionals who build with AI.</strong></p>
<p align="center"><sub>Made with precision by <a href="https://github.com/brainbytes-dev">Brain Bytes</a></sub></p>
