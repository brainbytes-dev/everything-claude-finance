# Contributing to Everything Claude Finance

Thank you for contributing to Everything Claude Finance! This guide covers how to add new industry verticals, regulatory jurisdictions, and accounting standard skills.

## Getting Started

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make your changes
4. Submit a pull request

## Adding an Industry Vertical Skill

Industry-specific skills live in the appropriate category folder under `skills/`. Each skill follows this template:

```markdown
---
name: your-skill-name
category: accounting | tax | compliance | ...
version: 1.0.0
industry: healthcare | real-estate | fintech | ...
---

# Skill Name

## Context
When this skill is activated and which industry it serves.

## Applicable Standards
GAAP/IFRS references, industry-specific guidance (e.g., ASC 954 for healthcare).

## Methodology
Step-by-step approach for the analysis.

## Outputs
What the skill produces (models, memos, reports).

## Verification
How to verify accuracy against source standards.
```

### Requirements for Industry Skills

- Must reference specific accounting standards or regulatory frameworks
- Must specify which jurisdictions apply
- Must include common industry-specific pitfalls
- Must provide verification steps against authoritative guidance

## Adding a Regulatory Jurisdiction

When extending compliance skills to new jurisdictions:

```markdown
---
name: jurisdiction-compliance
category: compliance
version: 1.0.0
jurisdiction: EU | UK | US | APAC
regulations: [MiFID-II, GDPR, SOX]
---

# Jurisdiction Compliance

## Regulatory Framework
Governing bodies and key regulations.

## Filing Requirements
Deadlines, forms, and reporting obligations.

## Penalties
Non-compliance consequences and materiality.

## Cross-Border Considerations
Interactions with other jurisdictions.
```

### Requirements for Jurisdiction Skills

- Must cite specific regulatory codes and sections
- Must include filing deadlines and frequencies
- Must specify which entity types are affected
- Must note cross-border interaction rules

## Adding an Accounting Standard Skill

For new or updated accounting standard guidance:

```markdown
---
name: standard-name
category: accounting
version: 1.0.0
standard: ASC-XXX | IFRS-XX
effective_date: YYYY-MM-DD
---

# Standard Name

## Scope
Which transactions and entities this standard covers.

## Recognition Criteria
When to recognize items under this standard.

## Measurement
How to measure (fair value, amortized cost, etc.).

## Disclosure Requirements
Required financial statement disclosures.

## Transition Guidance
How to adopt the standard (retrospective, modified retrospective).
```

### Requirements for Standard Skills

- Must reference the authoritative codification
- Must include practical examples
- Must cover both GAAP and IFRS where applicable
- Must note effective dates and transition provisions

## Pull Request Checklist

- [ ] Skill follows the appropriate template structure
- [ ] Frontmatter is valid YAML with all required fields
- [ ] Applicable standards are cited
- [ ] Jurisdiction(s) specified where relevant
- [ ] Verification steps included
- [ ] No outdated standard references
- [ ] README updated (if adding new skill/agent/command)
- [ ] CHANGELOG updated

## Code of Conduct

Please read our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

## Questions?

Open an issue or start a discussion. We are happy to help!
