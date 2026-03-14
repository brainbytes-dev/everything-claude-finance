#!/usr/bin/env node

/**
 * Post-edit hook: Warns if IFRS and GAAP terms are mixed in the same document.
 */

const fs = require("fs");

const input = JSON.parse(fs.readFileSync("/dev/stdin", "utf8"));
const filePath = input.tool_input?.file_path || input.tool_input?.path || "";

// Only check relevant file types
const relevantExtensions = [".md", ".txt", ".csv"];
const hasRelevantExtension = relevantExtensions.some((ext) =>
  filePath.toLowerCase().endsWith(ext)
);

if (!hasRelevantExtension) {
  process.exit(0);
}

let content = "";
try {
  content = fs.readFileSync(filePath, "utf8");
} catch {
  process.exit(0);
}

// Skip files that are explicitly about comparing standards
if (/comparison|vs\.?\s|differences between|ifrs.*gaap.*comparison/i.test(content.substring(0, 500))) {
  process.exit(0);
}

const warnings = [];

// IFRS-specific terms
const ifrsTerms = [
  /\bIFRS\s?\d+\b/i,
  /\bIAS\s?\d+\b/i,
  /\bright-of-use asset\b/i,
  /\bROU asset\b/i,
  /\bexpected credit loss(es)?\b/i,
  /\bECL\b/,
  /\bFVOCI\b/,
  /\bFVTPL\b/,
  /\bvalue in use\b/i,
  /\bincremental borrowing rate\b/i,
];

// GAAP-specific terms
const gaapTerms = [
  /\bASC\s?\d+\b/i,
  /\bSFAS\s?\d+\b/i,
  /\bvaluation allowance\b/i,
  /\bASU\s?\d{4}-\d+\b/i,
  /\bFASB\b/,
  /\bLIFO\b/,
  /\bother-than-temporary impairment\b/i,
  /\bOTTI\b/,
  /\b606\b.*revenue/i,
  /\b842\b.*lease/i,
];

const hasIFRS = ifrsTerms.some((pattern) => pattern.test(content));
const hasGAAP = gaapTerms.some((pattern) => pattern.test(content));

if (hasIFRS && hasGAAP) {
  const foundIFRS = ifrsTerms
    .filter((p) => p.test(content))
    .map((p) => content.match(p)?.[0])
    .filter(Boolean)
    .slice(0, 3);
  const foundGAAP = gaapTerms
    .filter((p) => p.test(content))
    .map((p) => content.match(p)?.[0])
    .filter(Boolean)
    .slice(0, 3);

  warnings.push(
    `Document appears to mix IFRS terms (${foundIFRS.join(", ")}) with US GAAP terms (${foundGAAP.join(", ")}). Ensure this is intentional (e.g., a comparison document). Mixing standards in a single analysis can produce incorrect accounting treatments.`
  );
}

if (warnings.length > 0) {
  const header = "FINANCE PLUGIN — Standards Check:";
  console.error(`${header}\n${warnings.map((w) => `  - ${w}`).join("\n")}`);
}

process.exit(0);
