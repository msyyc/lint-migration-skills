import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REQUIRED_H2 = [
  "Scope",
  "Coverage",
  "Why diagnostic counts differ",
  "One-sided cases",
  "Function-level coverage",
  "Run settings and evidence",
];

function slugifyHeading(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/ /g, "-");
}

function splitSections(markdown) {
  const lines = markdown.split(/\r?\n/);
  const h1s = [];
  const sections = [];
  let current = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const h1 = line.match(/^#\s+(.+)$/);
    if (h1) {
      h1s.push(h1[1].trim());
      continue;
    }
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      current = { heading: h2[1].trim(), lines: [] };
      sections.push(current);
      continue;
    }
    if (current) current.lines.push(line);
  }
  return { h1s, sections };
}

function parseFirstTable(lines) {
  const tableLines = [];
  let inTable = false;
  for (const line of lines) {
    if (line.trim().startsWith("|")) {
      inTable = true;
      tableLines.push(line.trim());
    } else if (inTable) {
      break;
    }
  }
  if (tableLines.length < 3) return null;
  const splitRow = (row) =>
    row
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
  const headers = splitRow(tableLines[0]);
  const rows = tableLines.slice(2).map(splitRow);
  return { headers, rows };
}

function parseCountCell(cell) {
  const plain = cell.replace(/[*`]/g, "").trim();
  const linkMatch = plain.match(/^\[(\d+)\*?\]\([^)]+\)$/);
  if (linkMatch) return { value: Number(linkMatch[1]), linked: true };
  const numMatch = plain.match(/^(\d+)\*?$/);
  if (numMatch) return { value: Number(numMatch[1]), linked: false };
  return null;
}

function parseGroupedCount(cell) {
  if ((cell ?? "").replace(/[*`]/g, "").trim() === "N/A") return null;
  return parseCountCell(cell ?? "")?.value;
}

function verifyGroupedSections(byHeading, errors) {
  const scope = byHeading.Scope ?? [];
  for (const [label, allowEmpty] of [["Implementation", false], ["Activation / enablement", true]]) {
    const prefix = `- **${label}:**`;
    const fields = scope.filter((line) => line.startsWith(prefix));
    const value = fields[0]?.slice(prefix.length).trim();
    if (fields.length !== 1 || (!value && !allowEmpty) ||
      (value && !/^\[[^\]]+\]\(https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/pull\/\d+\)$/.test(value))) {
      errors.push(`Scope '${label}' must contain only a GitHub PR link${allowEmpty ? " or be empty" : ""}.`);
    }
  }
  if (scope.some((line) => /^\s*-\s+\*\*Population scope:/i.test(line))) {
    errors.push("Population scope belongs in Notes, not Scope.");
  }

  const notes = byHeading.Notes ?? [];
  const noteValues = {};
  for (const label of ["Count basis", "Percentage", "Difference"]) {
    const prefix = `- **${label}:**`;
    noteValues[label] = notes.find((line) => line.startsWith(prefix))?.slice(prefix.length).trim();
    if (!noteValues[label] || /^N\/A[.\s]*$/.test(noteValues[label])) {
      errors.push(`Notes must include a substantive '${label}' explanation.`);
    }
  }
  if (!/Swagger\s+(?:minus|[−-])\s+TypeSpec/i.test(noteValues.Difference ?? "")) {
    errors.push("Notes Difference must state the Swagger minus TypeSpec sign convention.");
  }

  const coverageLines = byHeading.Coverage ?? [];
  const coverage = parseFirstTable(coverageLines);
  const coverageHeaders = ["Swagger valid grouped findings", "TypeSpec valid grouped findings", "Percentage"];
  let swagger;
  let typespec;
  if (!coverage || JSON.stringify(coverage.headers) !== JSON.stringify(coverageHeaders) ||
    coverage.rows.length !== 1 || coverage.rows[0].length !== 3) {
    errors.push("Coverage must contain exactly the three valid-grouped metric columns and one data row.");
  } else {
    [swagger, typespec] = coverage.rows[0].slice(0, 2).map(parseGroupedCount);
    if (swagger === undefined || typespec === undefined) {
      errors.push("Coverage valid grouped counts must be nonnegative integers or N/A.");
    }
    const percent = coverage.rows[0][2].replace(/[*`]/g, "").trim();
    const match = percent.match(/^(\d+(?:\.\d+)?)%$/);
    if (percent !== "N/A" && !match) {
      errors.push("Coverage Percentage must be a percentage or N/A.");
    }
    if (match) {
      const fraction = (noteValues.Percentage ?? "").match(/(\d+)\s*\/\s*(\d+)/);
      if (!fraction || Number(fraction[2]) === 0 || Number(fraction[1]) > Number(fraction[2])) {
        errors.push("Numeric Percentage needs a valid nonzero-denominator fraction in Notes.");
      } else {
        const expected = Number(fraction[1]) / Number(fraction[2]) * 100;
        const precision = match[1].split(".")[1]?.length ?? 0;
        if (Number(match[1]) > 100 || Math.abs(Number(match[1]) - expected) > 0.5 * 10 ** -precision + 1e-9) {
          errors.push(`Percentage arithmetic mismatch: ${percent} does not match ${fraction[0]}.`);
        }
      }
    }
  }
  if (coverageLines.filter((line) => line.trim()).length !== 3 ||
    coverageLines.some((line) => line.trim() && !line.trim().startsWith("|"))) {
    errors.push("Coverage may contain only its three-metric table; move qualifications to Notes.");
  }

  const table = parseFirstTable(byHeading["Why diagnostic counts differ"] ?? []);
  if (!table || JSON.stringify(table.headers) !== JSON.stringify(["Comparison", "Swagger", "TypeSpec", "Explanation"])) {
    errors.push("Why diagnostic counts differ must use Comparison, Swagger, TypeSpec, Explanation columns.");
  } else {
    const rowLabel = (row) => row[0]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, "").toLowerCase();
    const findRow = (label) => table.rows.find((row) => rowLabel(row) === label.toLowerCase());
    const observedLabels = [
      "grouped cases (all observations)",
      "shared case keys (observed)",
      "swagger-only cases (observed)",
      "typespec-only cases (observed)",
      "total grouped cases (all observations)",
    ];
    const total = findRow("Total valid grouped findings");
    const difference = findRow("grouped cases difference");
    for (const row of table.rows) {
      if (row.length !== 4) errors.push(`Malformed valid-grouped comparison row '${row[0]}'.`);
      if (/\braw\b|unfiltered/i.test(row[0])) {
        errors.push("Raw or unfiltered rows do not belong in the valid-grouped comparison.");
      }
      if (row === difference) continue;
      const values = [parseGroupedCount(row[1]), parseGroupedCount(row[2])];
      if (observedLabels.includes(rowLabel(row))) {
        if (values.some((value) => typeof value !== "number")) {
          errors.push(`Observed row '${row[0]}' needs established nonnegative integer grouped counts.`);
        }
        continue;
      }
      if (/\((?:observed|all observations)\)$/.test(rowLabel(row))) {
        errors.push(`Unknown observed grouped row '${row[0]}'.`);
      }
      if (values.includes(undefined)) errors.push(`Comparison row '${row[0]}' needs valid grouped counts or N/A.`);
      for (const [index, count] of values.entries()) {
        const headline = [swagger, typespec][index];
        if (typeof count === "number" && typeof headline === "number" && count > headline) {
          errors.push(`Valid grouped subtotal '${row[0]}' exceeds its Coverage total.`);
        }
      }
      if (table.rows.some((row) => observedLabels.includes(rowLabel(row)))) {
        if (!observedLabels.every((label) => table.rows.filter((row) => rowLabel(row) === label).length === 1)) {
          errors.push("Observed grouped comparisons need each of the five labeled observation rows exactly once.");
        } else {
          const counts = observedLabels.map((label) => findRow(label).slice(1, 3).map(parseGroupedCount));
          if (counts.flat().every((value) => typeof value === "number")) {
            const [[allSw, allTs], [sharedSw, sharedTs], [onlySw, zeroTs], [zeroSw, onlyTs], [totalSw, totalTs]] = counts;
            if (allSw !== totalSw || allTs !== totalTs || sharedSw !== sharedTs ||
              zeroSw !== 0 || zeroTs !== 0 || sharedSw + onlySw !== totalSw || sharedTs + onlyTs !== totalTs) {
              errors.push("Observed grouped totals must independently equal shared plus one-sided keys.");
            }
            if ((typeof swagger === "number" && swagger > totalSw) ||
              (typeof typespec === "number" && typespec > totalTs)) {
              errors.push("Complete valid totals cannot exceed observed grouped populations in the same unit.");
            }
          }
        }
      }
    }
    if (!total || parseGroupedCount(total[1]) !== swagger || parseGroupedCount(total[2]) !== typespec) {
      errors.push("Total valid grouped findings must match the Coverage valid counts, including N/A.");
    }
    if (!difference) {
      errors.push("Missing required 'grouped cases difference' row.");
    } else {
      if (difference[1] || difference[2]) {
        errors.push("grouped cases difference uses empty count cells and a signed equation or N/A in Explanation.");
      }
      const equation = (difference[3] ?? "").match(/(\d+)\s*[−-]\s*(\d+)\s*=\s*([+−-]?\d+)/);
      if (swagger === null || typespec === null) {
        if (!/\bN\/A\b/.test(difference[3] ?? "") || equation) {
          errors.push("grouped cases difference must be N/A when either complete valid total is N/A.");
        }
      } else if (typeof swagger === "number" && typeof typespec === "number" &&
        (!equation || Number(equation[1]) !== swagger || Number(equation[2]) !== typespec ||
          Number(equation[3].replace("−", "-")) !== swagger - typespec)) {
        errors.push("grouped cases difference must equal the Coverage valid Swagger total minus the valid TypeSpec total.");
      }
    }
    const shared = findRow("Shared valid groups");
    const swOnly = findRow("Swagger-only valid groups");
    const tsOnly = findRow("TypeSpec-only valid groups");
    if (shared && swOnly && tsOnly) {
      const values = [shared[1], shared[2], swOnly[1], swOnly[2], tsOnly[1], tsOnly[2]].map(parseGroupedCount);
      if (values.every((value) => typeof value === "number")) {
        const [sharedSw, sharedTs, onlySw, oppositeTs, oppositeSw, onlyTs] = values;
        if (sharedSw !== sharedTs || oppositeTs !== 0 || oppositeSw !== 0 ||
          sharedSw + onlySw !== swagger || sharedTs + onlyTs !== typespec) {
          errors.push("Complete valid grouped partitions must reconcile independently to Coverage totals.");
        }
      }
    }
  }

  const oneSided = parseFirstTable(byHeading["One-sided cases"] ?? []);
  if (!oneSided || oneSided.headers.length !== 3 ||
    oneSided.rows.some((row) => row.length !== 3)) {
    errors.push("One-sided cases needs a three-column cause/validity, evidence, and action table.");
  }
}

export function verifyMigrationReport(migrationMarkdown, casesMarkdown) {
  const errors = [];
  const { h1s, sections } = splitSections(migrationMarkdown);

  // 1. Check H1
  if (h1s.length !== 1 || !/^Migration report:\s+`[^`]+`$/.test(h1s[0])) {
    errors.push(
      `Expected exactly one H1 matching '# Migration report: \`<rule>\`', found: ${JSON.stringify(h1s)}`,
    );
  }

  const actualH2 = sections.map((s) => s.heading);
  const grouped = actualH2.includes("Notes") ||
    parseFirstTable(sections.find((section) => section.heading === "Coverage")?.lines ?? [])?.headers[0] === "Swagger valid grouped findings";
  const requiredH2 = grouped ? [...REQUIRED_H2.slice(0, -1), "Notes"] : REQUIRED_H2;
  if (
    actualH2.length !== requiredH2.length ||
    actualH2.some((heading, idx) => heading !== requiredH2[idx])
  ) {
    errors.push(
      `H2 sections must be exactly ${JSON.stringify(requiredH2)}, found ${JSON.stringify(actualH2)}`,
    );
  }

  const byHeading = Object.fromEntries(sections.map((s) => [s.heading, s.lines]));

  if (grouped) {
    verifyGroupedSections(byHeading, errors);
  }
  // 3. Check One-sided cases table
  let dispSwTotal = null;
  let dispTsTotal = null;
  if (!grouped && byHeading["One-sided cases"]) {
    const table = parseFirstTable(byHeading["One-sided cases"]);
    if (!table) {
      errors.push("## One-sided cases is missing its disposition table.");
    } else {
      const expectedHeaders = ["Disposition", "Swagger-only", "TypeSpec-only"];
      if (JSON.stringify(table.headers) !== JSON.stringify(expectedHeaders)) {
        errors.push(
          `## One-sided cases table headers must be ${JSON.stringify(expectedHeaders)}, found ${JSON.stringify(table.headers)}`,
        );
      }
      const totalRow = table.rows.find((r) => /Total \(unique cases\)/i.test(r[0] ?? ""));
      if (!totalRow) {
        errors.push("## One-sided cases table is missing a '**Total (unique cases)**' row.");
      } else {
        dispSwTotal = parseCountCell(totalRow[1] ?? "")?.value ?? null;
        dispTsTotal = parseCountCell(totalRow[2] ?? "")?.value ?? null;
        if (dispSwTotal === null || dispTsTotal === null) {
          errors.push("## One-sided cases total row counts must be numeric.");
        }
      }
      for (const row of table.rows) {
        if (/Total/i.test(row[0] ?? "")) continue;
        for (const colIdx of [1, 2]) {
          const parsed = parseCountCell(row[colIdx] ?? "");
          if (!parsed) {
            errors.push(`## One-sided cases row '${row[0]}' has unparseable count '${row[colIdx]}'.`);
          } else if (parsed.value > 0 && !parsed.linked) {
            errors.push(
              `## One-sided cases row '${row[0]}' has nonzero count ${parsed.value} without a cases.md link.`,
            );
          }
        }
      }
    }
  }

  // 4. Check Coverage table
  let covSwTotal = null;
  let covTsTotal = null;
  if (!grouped && byHeading["Coverage"]) {
    const table = parseFirstTable(byHeading["Coverage"]);
    if (!table) {
      errors.push("## Coverage is missing its diagnostics table.");
    } else {
      if (table.headers[0] !== "Evidence" || table.headers[table.headers.length - 1] !== "Total") {
        errors.push(
          `## Coverage table must start with 'Evidence' and end with 'Total', found ${JSON.stringify(table.headers)}`,
        );
      }
      const swRow = table.rows.find((r) => r[0] === "Swagger");
      const tsRow = table.rows.find((r) => r[0] === "TypeSpec");
      if (!swRow || !tsRow) {
        errors.push("## Coverage table must contain 'Swagger' and 'TypeSpec' rows.");
      } else {
        covSwTotal = parseCountCell(swRow[swRow.length - 1] ?? "")?.value ?? null;
        covTsTotal = parseCountCell(tsRow[tsRow.length - 1] ?? "")?.value ?? null;
      }
    }
  }

  // 5. Check Why diagnostic counts differ table & reconciliation math
  if (!grouped && byHeading["Why diagnostic counts differ"]) {
    const table = parseFirstTable(byHeading["Why diagnostic counts differ"]);
    if (!table) {
      errors.push("## Why diagnostic counts differ is missing its reconciliation table.");
    } else {
      const expectedHeaders = ["Comparison", "Swagger", "TypeSpec", "Explanation"];
      if (JSON.stringify(table.headers) !== JSON.stringify(expectedHeaders)) {
        errors.push(
          `## Why diagnostic counts differ headers must be ${JSON.stringify(expectedHeaders)}, found ${JSON.stringify(table.headers)}`,
        );
      }
      const findRow = (re) => table.rows.find((r) => re.test(r[0] ?? ""));
      const rawRow = findRow(/^Raw diagnostics$/i);
      const sharedRow = findRow(/Shared case keys/i);
      const swOnlyRow = findRow(/Swagger-only cases/i);
      const tsOnlyRow = findRow(/TypeSpec-only cases/i);
      const groupedRow = findRow(/^Total grouped cases$/i);
      const diffRow = findRow(/^Raw difference$/i);
      for (const [label, row] of [
        ["Raw diagnostics", rawRow],
        ["Shared case keys", sharedRow],
        ["Swagger-only cases", swOnlyRow],
        ["TypeSpec-only cases", tsOnlyRow],
        ["Total grouped cases", groupedRow],
        ["Raw difference", diffRow],
      ]) {
        if (!row) errors.push(`## Why diagnostic counts differ is missing required row '${label}'.`);
      }

      if (rawRow && sharedRow && swOnlyRow && tsOnlyRow && groupedRow && diffRow) {
        const rawSw = parseCountCell(rawRow[1])?.value;
        const rawTs = parseCountCell(rawRow[2])?.value;
        const sharedSw = parseCountCell(sharedRow[1])?.value;
        const sharedTs = parseCountCell(sharedRow[2])?.value;
        const soSw = parseCountCell(swOnlyRow[1])?.value;
        const soTs = parseCountCell(swOnlyRow[2])?.value;
        const toSw = parseCountCell(tsOnlyRow[1])?.value;
        const toTs = parseCountCell(tsOnlyRow[2])?.value;
        const grpSw = parseCountCell(groupedRow[1])?.value;
        const grpTs = parseCountCell(groupedRow[2])?.value;

        if (covSwTotal !== null && rawSw !== covSwTotal) {
          errors.push(`Raw Swagger count (${rawSw}) does not match Coverage Total (${covSwTotal}).`);
        }
        if (covTsTotal !== null && rawTs !== covTsTotal) {
          errors.push(`Raw TypeSpec count (${rawTs}) does not match Coverage Total (${covTsTotal}).`);
        }
        if (sharedSw !== sharedTs) {
          errors.push(`Shared case keys must match across columns (${sharedSw} vs ${sharedTs}).`);
        }
        if (soTs !== 0) errors.push(`Swagger-only cases TypeSpec column must be 0, found ${soTs}.`);
        if (toSw !== 0) errors.push(`TypeSpec-only cases Swagger column must be 0, found ${toSw}.`);
        if (dispSwTotal !== null && soSw !== dispSwTotal) {
          errors.push(`Swagger-only cases (${soSw}) != One-sided cases total (${dispSwTotal}).`);
        }
        if (dispTsTotal !== null && toTs !== dispTsTotal) {
          errors.push(`TypeSpec-only cases (${toTs}) != One-sided cases total (${dispTsTotal}).`);
        }
        if (grpSw !== sharedSw + soSw) {
          errors.push(`Total grouped Swagger (${grpSw}) != shared (${sharedSw}) + Swagger-only (${soSw}).`);
        }
        if (grpTs !== sharedTs + toTs) {
          errors.push(`Total grouped TypeSpec (${grpTs}) != shared (${sharedTs}) + TypeSpec-only (${toTs}).`);
        }
        const expectedDiff = rawSw - rawTs;
        const diffMatch = (diffRow[3] ?? "").match(/(\d+)\s*[−-]\s*(\d+)\s*=\s*([+−-]?\d+)/);
        if (!diffMatch) {
          errors.push(`Raw difference row must include '<R_s> − <R_t> = <diff>', found '${diffRow[3]}'.`);
        } else {
          const parsedDiff = Number(diffMatch[3].replace("−", "-"));
          if (Number(diffMatch[1]) !== rawSw || Number(diffMatch[2]) !== rawTs || parsedDiff !== expectedDiff) {
            errors.push(
              `Raw difference math mismatch: expected ${rawSw} − ${rawTs} = ${expectedDiff}, found '${diffMatch[0]}'.`,
            );
          }
        }
      }
    }
  }

  // 6. Check Function-level coverage table
  if (byHeading["Function-level coverage"]) {
    const table = parseFirstTable(byHeading["Function-level coverage"]);
    if (!table) {
      errors.push("## Function-level coverage is missing its mapping table.");
    } else {
      const expectedHeaders = ["Swagger behavior", "TypeSpec outcome and limit"];
      if (JSON.stringify(table.headers) !== JSON.stringify(expectedHeaders)) {
        errors.push(
          `## Function-level coverage headers must be ${JSON.stringify(expectedHeaders)}, found ${JSON.stringify(table.headers)}`,
        );
      }
    }
  }

  // 7. Check local-only filesystem paths
  const localPathRe = /(?:^|[\s(`"'])(?:[A-Za-z]:\\|file:\/\/\/[A-Za-z]:)/m;
  if (localPathRe.test(migrationMarkdown)) {
    errors.push("migration.md contains a local-only filesystem path.");
  }

  // 8. Check cases.md anchors if provided
  if (casesMarkdown !== undefined) {
    if (localPathRe.test(casesMarkdown)) {
      errors.push("cases.md contains a local-only filesystem path.");
    }
    const anchors = new Set();
    for (const line of casesMarkdown.split(/\r?\n/)) {
      const m = line.match(/^#{1,6}\s+(.+)$/);
      if (m) anchors.add(slugifyHeading(m[1]));
    }
    for (const [, anchor] of migrationMarkdown.matchAll(/\(cases\.md#([^)]+)\)/g)) {
      if (!anchors.has(anchor)) {
        errors.push(`Link '(cases.md#${anchor})' in migration.md does not match any heading in cases.md.`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const migrationFile = process.argv[2];
  if (!migrationFile) {
    console.error("Usage: node tools/report-verifier/verify-report.mjs <migration.md> [cases.md]");
    process.exit(1);
  }
  const casesFile = process.argv[3] ?? path.join(path.dirname(migrationFile), "cases.md");
  const migrationMd = fs.readFileSync(migrationFile, "utf8");
  const casesMd = fs.existsSync(casesFile) ? fs.readFileSync(casesFile, "utf8") : undefined;
  const result = verifyMigrationReport(migrationMd, casesMd);
  if (!result.ok) {
    console.error("Format conformance check FAILED:");
    for (const err of result.errors) console.error(`  - ${err}`);
    process.exit(2);
  }
  console.log(`Format conformance check PASSED: ${migrationFile}`);
}
