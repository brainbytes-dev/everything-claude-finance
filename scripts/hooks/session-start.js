#!/usr/bin/env node

/**
 * Session start hook: Welcome message with available finance commands.
 */

const message = `
=====================================
  FINANCE PLUGIN ACTIVE
=====================================

Available commands:

  INVESTMENT BANKING          ACCOUNTING & AUDIT
  /valuation                  /audit-checklist
  /pitch-book                 /compliance-check
  /due-diligence
  /lbo-model                  FP&A & CONTROLLING
  /financial-model            /budget-forecast
                              /variance-analysis
  CORPORATE FINANCE           /cash-flow
  /ratio-analysis             /cost-analysis
  /scenario-plan              /earnings-model

  VC / PE                     TAX
  /cap-table                  /tax-planning
  /term-sheet
  /investment-memo            ESG & MACRO
                              /esg-report
  CREDIT                      /macro-brief
  /credit-review
  /risk-assessment

Standards: IFRS | US GAAP | HGB
Regulations: Basel III | SOX | MaRisk | AML/KYC

All outputs are audit-ready with documented assumptions.
=====================================
`;

console.log(message);
process.exit(0);
