---
description: Create structured pitch book sections for client presentations
agent: investment-banker
arguments:
  - name: topic
    description: Pitch book topic or deal name
    required: true
  - name: section
    description: Section to create (overview, market, valuation, process, credentials, full)
    default: full
  - name: audience
    description: Target audience (board, management, investor, lender)
    default: management
---

# /pitch-book — Create Pitch Book Sections

## What This Command Does

Generates structured pitch book content following investment banking presentation standards. Creates clear, data-driven slides with executive summaries, market overviews, valuation analyses, transaction process timelines, and credentials sections. Output is structured for direct use in presentation software.

## When to Use

- M&A sell-side or buy-side mandate pitches
- Strategic alternatives presentations to boards
- Capital raising presentations to investors
- Management presentations for due diligence
- Credentials decks for new client pitches
- Sector overview presentations

## How It Works

1. **Structure Planning**: Determines appropriate sections based on the pitch type and audience
2. **Content Generation**: Creates each section with appropriate detail level — board audiences get strategic summaries, management gets operational detail
3. **Data Visualization Guidance**: Suggests chart types and data layouts for each slide
4. **Narrative Flow**: Ensures a logical storyline from situation overview through recommendation
5. **Formatting**: Uses IB-standard formatting conventions — sources at bottom, disclaimers included, consistent terminology

## Example Usage

**Input:**
```
/pitch-book topic:"Project Atlas — Strategic Alternatives" section:overview audience:board
```

**Output:**
```
# Project Atlas — Strategic Alternatives Review
## Presentation to the Board of Directors | Strictly Confidential

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SLIDE 1: Situation Overview
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Key Messages:**
• Atlas operates in an attractive, consolidating market with 7.2% CAGR
• The company has reached an inflection point — scale required for next growth phase
• Three strategic paths available: organic growth, strategic partnership, or sale process
• Board mandate: evaluate all options and recommend optimal path by Q3 2026

**Suggested Visual:** 2×2 matrix — market attractiveness vs. competitive position

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SLIDE 2: Executive Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Key Messages:**
• Revenue EUR 85M (2025A), EBITDA EUR 18.5M (21.8% margin)
• Market leader in DACH region (#1 share, 28%)
• Attractive financial profile: 85% recurring revenue, <5% churn, 115% NRR
• Preliminary indication of value: EUR 200M–260M (10.8x–14.1x EBITDA)

**Supporting Data Table:**
| Metric            | 2023A | 2024A | 2025A | Comment              |
|-------------------|-------|-------|-------|----------------------|
| Revenue (EUR M)   | 62.0  | 73.5  | 85.0  | 17.1% CAGR           |
| EBITDA (EUR M)    | 11.8  | 15.2  | 18.5  | Margin expanding      |
| FCF (EUR M)       | 8.2   | 11.0  | 14.1  | Strong conversion     |
| Net Debt (EUR M)  | 12.0  | 8.5   | 4.2   | Deleveraging rapidly  |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SLIDE 3: Strategic Alternatives Overview
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Option               | Pros                        | Cons                     | Timeline  |
|----------------------|-----------------------------|--------------------------|-----------|
| Status quo           | Retain control, upside      | Scale limitations        | Ongoing   |
| Strategic partner    | Synergies, partial exit     | Complexity, governance   | 6–9 months|
| Full sale process    | Maximum value, clean exit   | Loss of control          | 4–6 months|
| IPO                  | Retain upside, liquidity    | Market risk, cost        | 9–12 months|

**Recommendation:** Run a targeted dual-track process (strategic sale + select
financial sponsors) to maximize competitive tension and optionality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SLIDE 4: Preliminary Valuation Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Suggested Visual:** Football field chart showing valuation ranges by method

| Methodology         | Low (EUR M) | Mid (EUR M) | High (EUR M) |
|---------------------|-------------|-------------|--------------|
| DCF (WACC 8–10%)    | 195         | 230         | 270          |
| Trading Comps       | 185         | 215         | 250          |
| Precedent M&A       | 210         | 245         | 285          |
| **Blended Range**   | **200**     | **230**     | **260**      |

Note: Excludes potential synergy value to strategic acquirers (estimated
EUR 20M–40M incremental).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Disclaimer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This document is confidential and has been prepared solely for discussion
purposes. It does not constitute a recommendation or offer. All projections
are based on management estimates and publicly available information.

Source: Company management, annual reports, Capital IQ, Mergermarket
```

## Related Agents

- **investment-banker** — Primary agent for pitch book creation
- **equity-researcher** — For market data and peer analysis sections
- **fpa-analyst** — For financial projection slides
