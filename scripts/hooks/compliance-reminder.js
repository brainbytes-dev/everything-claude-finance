#!/usr/bin/env node

/**
 * Post-edit hook: Warns about insider information risks, AML triggers,
 * and conflict of interest terms in financial documents.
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

const warnings = [];

// Check for insider information risk indicators
const insiderPatterns = [
  /\bnon-public\b/i,
  /\bMNPI\b/,
  /\binsider\s+(information|knowledge|trading)\b/i,
  /\bbefore\s+(the\s+)?announcement\b/i,
  /\bnot\s+yet\s+(public|announced|disclosed)\b/i,
  /\bconfidential\s+(information|data|figures)\b/i,
  /\bembargo(ed)?\b/i,
  /\bpre-release\b/i,
];

const insiderMatches = insiderPatterns.filter((p) => p.test(content));
if (insiderMatches.length > 0) {
  warnings.push(
    "Document contains language suggesting potential insider information or MNPI. Ensure all information used is publicly available. Using material non-public information in trading or advisory decisions is a serious legal violation."
  );
}

// Check for AML trigger terms
const amlPatterns = [
  /\bstructur(e|ed|ing)\s+(payment|transaction|deposit|transfer)s?\b/i,
  /\bsmurfing\b/i,
  /\bshell\s+compan(y|ies)\b/i,
  /\bnominee\s+(director|shareholder|account)\b/i,
  /\boffshore\s+(account|entity|structure)\b/i,
  /\bcash\s+intensive\b/i,
  /\bround[- ]trip(ping)?\b/i,
  /\blayer(ing|ed)\s+(transaction|transfer|payment)s?\b/i,
];

const amlMatches = amlPatterns.filter((p) => p.test(content));
if (amlMatches.length > 0) {
  warnings.push(
    "Document contains terms associated with AML risk indicators (e.g., structuring, shell companies, layering). If this is an analytical document, ensure findings are escalated through proper compliance channels."
  );
}

// Check for conflict of interest indicators
const conflictPatterns = [
  /\bconflict\s+of\s+interest\b/i,
  /\brelated[- ]party\b/i,
  /\bself[- ]dealing\b/i,
  /\bdual\s+role\b/i,
  /\bpersonal\s+(interest|benefit|gain)\b/i,
  /\bfront[- ]running\b/i,
];

const conflictMatches = conflictPatterns.filter((p) => p.test(content));
if (conflictMatches.length > 0) {
  warnings.push(
    "Document references potential conflicts of interest. Ensure all conflicts are disclosed, documented, and managed according to the firm's conflict of interest policy."
  );
}

if (warnings.length > 0) {
  const header = "FINANCE PLUGIN — Compliance Reminder:";
  console.error(`${header}\n${warnings.map((w) => `  - ${w}`).join("\n")}`);
}

process.exit(0);
