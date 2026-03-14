# Changelog

All notable changes to Everything Claude Finance will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-03-15

### Added

#### Agents (20)
- Investment Banker agent for M&A advisory and deal structuring
- FP&A Analyst agent for budgeting, forecasting, and variance analysis
- Accounting Expert agent for GAAP/IFRS standards and financial statements
- Tax Strategist agent for tax planning, compliance, and transfer pricing
- Credit Analyst agent for credit risk assessment and ratings
- VC Analyst agent for startup valuation and term sheets
- PE Associate agent for LBO modeling and portfolio company analysis
- Economist agent for macro/micro analysis and policy impact
- BWL Strategist agent for business administration and corporate strategy
- Controller agent for management accounting and cost control
- Compliance Officer agent for regulatory compliance and internal controls
- Equity Research Analyst agent for company analysis and earnings models
- Wealth Manager agent for financial planning and estate planning
- Treasury Analyst agent for cash management and liquidity planning
- Insurance Analyst agent for risk assessment and coverage analysis
- Audit Manager agent for audit planning and SOX compliance
- Real Estate Analyst agent for property valuation and REIT analysis
- ESG Analyst agent for sustainability reporting and ESG scoring
- Restructuring Advisor agent for distressed debt and turnarounds
- Quantitative Analyst agent for financial modeling and pricing

#### Skills (70+)
- 6 Investment Banking skills (DCF, comps, merger models, pitch books)
- 5 FP&A skills (budgeting, variance analysis, forecasting, scenarios)
- 7 Accounting skills (financial statements, rev rec, leases, consolidation)
- 4 Tax skills (provision, transfer pricing, structuring, compliance)
- 3 Credit skills (scoring, debt capacity, distressed analysis)
- 5 VC & PE skills (startup valuation, LBO, cap tables, term sheets)
- 5 Economics skills (macro, micro, econometrics, policy, international)
- 4 BWL skills (strategy, business plans, org design, process optimization)
- 2 Controlling skills (cost accounting, management reporting)
- 4 Compliance skills (AML/KYC, SOX, regulatory reporting, internal controls)
- 2 Equity Research skills (earnings models, sector analysis)
- 2 Wealth Management skills (financial planning, estate planning)
- 1 Treasury skill (cash management)
- 1 Insurance skill (risk assessment)

#### Commands (22)
- `/valuation` for DCF, comps, and precedent transaction analysis
- `/lbo-model` for leveraged buyout modeling
- `/merger-model` for accretion/dilution analysis
- `/financial-statements` for financial statement preparation
- `/budget` for operating budget construction
- `/variance-report` for actual vs budget analysis
- `/tax-analysis` for tax provision and planning
- `/credit-analysis` for credit risk assessment
- `/cap-table` for cap table modeling
- `/term-sheet` for term sheet analysis
- `/economic-analysis` for economic research
- `/audit-plan` for audit planning
- `/compliance-review` for regulatory compliance
- `/equity-research` for company analysis
- `/financial-plan` for financial planning
- `/cost-analysis` for cost accounting
- `/revenue-model` for revenue recognition
- `/deal-memo` for investment memoranda
- `/restructuring` for distressed analysis
- `/esg-report` for ESG and sustainability
- `/treasury-report` for cash management
- `/pitch-book` for pitch book creation

#### Rules (5)
- Accuracy First rule
- Standards Compliant rule
- Regulatory Aware rule
- Audit Ready rule
- Professional Skepticism rule

#### Infrastructure
- Multi-agent workflow orchestration
- Context management for company financials, deal parameters, and regulatory frameworks
- Pre-output accuracy check hook
- Post-analysis compliance flag hook
- Complete documentation and contributing guidelines
