#!/usr/bin/env node

/**
 * Post-edit hook: Warns about hardcoded numbers without sources,
 * unflagged assumptions, and missing currency designations.
 */

const fs = require("fs");

const input = JSON.parse(fs.readFileSync("/dev/stdin", "utf8"));
const filePath = input.tool_input?.file_path || input.tool_input?.path || "";

// Only check relevant file types
const relevantExtensions = [".md", ".txt", ".csv", ".json", ".ts", ".js", ".py"];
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

const warnings = [];

// Check for large hardcoded numbers without source annotations
const largeNumbers = content.match(/\b\d{1,3}(,\d{3})+(\.\d+)?\b/g) || [];
const numbersWithoutSource = largeNumbers.filter((num) => {
  const idx = content.indexOf(num);
  const surroundingText = content.substring(
    Math.max(0, idx - 200),
    Math.min(content.length, idx + 200)
  );
  const hasSource =
    /source|reference|per|according|report|filing|bloomberg|reuters|annual|quarterly/i.test(
      surroundingText
    );
  const hasLabel =
    /assumed|estimated|projected|forecast|guidance|consensus|template|example/i.test(
      surroundingText
    );
  return !hasSource && !hasLabel;
});

if (numbersWithoutSource.length > 0) {
  warnings.push(
    `Found ${numbersWithoutSource.length} large number(s) without source annotations. Consider adding [Source] or [Assumed] labels for audit traceability.`
  );
}

// Check for potential assumptions not flagged
const assumptionPatterns =
  /\b(assume[ds]?|assumption|approximately|roughly|estimated?|about|around)\b/gi;
const assumptionMatches = content.match(assumptionPatterns) || [];
const flaggedAssumptions =
  content.match(/\[assumed\]|\[estimated\]|\[assumption\]/gi) || [];

if (
  assumptionMatches.length > 0 &&
  flaggedAssumptions.length < assumptionMatches.length / 2
) {
  warnings.push(
    "Document contains assumptions that may not be clearly flagged. Consider using [Assumed] or [Estimated] markers for clarity."
  );
}

// Check for monetary values without currency
const monetaryWithoutCurrency =
  content.match(/(?<![A-Z]{3}\s?)\b\d+(\.\d+)?\s?(million|billion|mn|bn|m|b)\b/gi) || [];
if (monetaryWithoutCurrency.length > 0) {
  warnings.push(
    `Found ${monetaryWithoutCurrency.length} monetary amount(s) that may be missing a currency designation (EUR, USD, GBP, etc.).`
  );
}

// Output warnings
if (warnings.length > 0) {
  const header = "FINANCE PLUGIN — Calculation Check:";
  console.error(`${header}\n${warnings.map((w) => `  - ${w}`).join("\n")}`);
}

process.exit(0);
