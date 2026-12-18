import assert from "node:assert/strict";
import test from "node:test";
import { verifyMigrationReport } from "../tools/report-verifier/verify-report.mjs";

const validMigration = `# Migration report: \`sample-rule\`

## Scope

- Swagger rules: \`SampleSwaggerRule\`
- TypeSpec rule: \`sample-rule\`

## Coverage

All 10 projects assessed.

| Evidence | Total |
| --- | ---: |
| Swagger | 3 |
| TypeSpec | 2 |

## Why diagnostic counts differ

| Comparison | Swagger | TypeSpec | Explanation |
|---|---:|---:|---|
| Raw diagnostics | 3 | 2 | One diagnostic per operation. |
| [Shared case keys](cases.md#shared-cases) | 2 | 2 | Grouped by service and path. |
| [Swagger-only cases](cases.md#swagger-only-false-positives) | 1 | 0 | Reported only by Swagger. |
| TypeSpec-only cases | 0 | 0 | None. |
| Total grouped cases | 3 | 2 | Swagger: 2 + 1; TypeSpec: 2 + 0. |
| Raw difference | | | Swagger minus TypeSpec: **3 − 2 = 1**. |

## One-sided cases

Found **1 Swagger-only** and **0 TypeSpec-only** cases.

| Disposition | Swagger-only | TypeSpec-only |
|---|---:|---:|
| Confirmed Swagger false positive | [1](cases.md#swagger-only-false-positives) | 0 |
| Confirmed TypeSpec issue | 0 | 0 |
| Needs investigation | 0 | 0 |
| **Total (unique cases)** | **1** | **0** |

## Function-level coverage

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| Check GET 200 schema | Preserved in declaration view. |

## Run settings and evidence

- TypeSpec and Swagger settings recorded. [Case evidence](cases.md).
`;

const validCases = `# Sample rule migration case evidence

## Swagger-only false positives

**1 case.**

## Shared cases

**2 cases.**
`;

test("verifyMigrationReport accepts a strictly conforming migration.md and cases.md", () => {
  for (const markdown of [
    validMigration,
    validMigration.replace("All 10 projects assessed.", "Swagger valid grouped findings: not established. All 10 projects assessed."),
  ]) {
    const res = verifyMigrationReport(markdown, validCases);
    assert.equal(res.ok, true, res.errors.join("\n"));
  }
});

test("verifyMigrationReport catches missing sections, math mismatches, unlinked nonzero counts, and broken anchors", () => {
  const broken = validMigration
    .replace("[1](cases.md#swagger-only-false-positives)", "1")
    .replace("3 − 2 = 1", "3 − 2 = 0")
    .replace("cases.md#shared-cases", "cases.md#nonexistent-anchor");
  const res = verifyMigrationReport(broken, validCases);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("without a cases.md link")));
  assert.ok(res.errors.some((e) => e.includes("Raw difference math mismatch")));
  assert.ok(res.errors.some((e) => e.includes("nonexistent-anchor")));
});

const groupedMigration = `# Migration report: \`sample-rule\`

## Scope

- **Swagger rules:** SampleSwaggerRule.
- **TypeSpec rule:** sample-rule.
- **Implementation:** [Azure/typespec-azure#6258](https://github.com/Azure/typespec-azure/pull/6258)
- **Activation / enablement:**

## Coverage

| Swagger valid grouped findings | TypeSpec valid grouped findings | Percentage |
| ---: | ---: | ---: |
| 5 | 7 | 60% |

## Why diagnostic counts differ

| Comparison | Swagger | TypeSpec | Explanation |
| --- | ---: | ---: | --- |
| Shared valid groups | 3 | 3 | Verified equivalent valid violations. |
| Swagger-only valid groups | 2 | 0 | Missed valid baseline findings. |
| TypeSpec-only valid groups | 0 | 4 | Confirmed additional valid findings. |
| Total valid grouped findings | 5 | 7 | False positives excluded from both sides. |
| grouped cases difference | | | 5 − 7 = -2. |

## One-sided cases

| Cause / validity | Evidence | Action |
| --- | --- | --- |
| Swagger false positive | [Case](cases.md#swagger-only-false-positives), excluded from totals. | None. |

## Function-level coverage

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| Require list | Covered, subject to assessed scope. |

## Notes

- **Count basis:** Synthetic grouped fixture: Swagger 6 groups minus 1 invalid = 5; TypeSpec 8 minus 1 invalid = 7.
- **Percentage:** Proposed baseline recall, 3 / 5 verified equivalent valid baseline violations in the same scope.
- **Difference:** Swagger minus TypeSpec, using Coverage's complete valid totals.
`;

test("valid-grouped reports accept three metrics, linked enablement or an empty field, and independent valid partitions", () => {
  for (const markdown of [
    groupedMigration,
    groupedMigration.replace("- **Activation / enablement:**", "- **Activation / enablement:** [Azure/azure-rest-api-specs#49041](https://github.com/Azure/azure-rest-api-specs/pull/49041)"),
  ]) {
    const result = verifyMigrationReport(markdown, validCases);
    assert.equal(result.ok, true, result.errors.join("\n"));
  }
});

test("unknown valid populations retain N/A totals and difference with substantive Notes", () => {
  const markdown = groupedMigration
    .replace("| 5 | 7 | 60% |", "| N/A | N/A | N/A |")
    .replace("| Shared valid groups | 3 | 3 |", "| Shared valid groups | N/A | N/A |")
    .replace("| Total valid grouped findings | 5 | 7 |", "| Total valid grouped findings | N/A | N/A |")
    .replace("5 − 7 = -2.", "N/A because complete valid populations remain unresolved.")
    .replace("3 / 5 verified equivalent valid baseline violations in the same scope.", "N/A because shared-key validity and matching remain unresolved.");
  const result = verifyMigrationReport(markdown, validCases);
  assert.equal(result.ok, true, result.errors.join("\n"));
  for (const broken of [
    markdown.replace("N/A because complete valid populations remain unresolved.", "2 − 4 = -2."),
    markdown.replace("- **Count basis:** Synthetic grouped fixture: Swagger 6 groups minus 1 invalid = 5; TypeSpec 8 minus 1 invalid = 7.", ""),
  ]) {
    assert.equal(verifyMigrationReport(broken, validCases).ok, false);
  }
});

test("valid-grouped validation rejects unfiltered totals, incorrect partitions, wrong sign, and unsupported percentages", () => {
  const mutations = [
    [groupedMigration.replace("| 5 | 7 | 60% |", "| 6 | 7 | 60% |"), "must match the Coverage"],
    [groupedMigration.replace("| Swagger-only valid groups | 2 | 0 |", "| Swagger-only valid groups | 1 | 0 |"), "partitions must reconcile"],
    [groupedMigration.replace("5 − 7 = -2", "5 − 7 = 2"), "must equal the Coverage"],
    [groupedMigration.replace("| grouped cases difference | | |", "| grouped cases difference | 6 | 8 |"), "empty count cells"],
    [groupedMigration.replace("60%", "70%"), "Percentage arithmetic mismatch"],
    [groupedMigration.replace("3 / 5", "0 / 0"), "nonzero-denominator"],
    [groupedMigration.replace("| Shared valid groups |", "| Raw diagnostics |"), "Raw or unfiltered"],
  ];
  for (const [markdown, expected] of mutations) {
    const result = verifyMigrationReport(markdown, validCases);
    assert.equal(result.ok, false);
    assert(result.errors.some((error) => error.includes(expected)), result.errors.join("\n"));
  }
});

test("valid-grouped validation rejects extra Coverage content, Scope prose, missing Notes, and broken anchors", () => {
  for (const markdown of [
    groupedMigration.replace("## Coverage\n", "## Coverage\n\nExecution completeness: 10 / 10.\n"),
    groupedMigration.replace("| 5 | 7 | 60% |", "| 5 | 7 | 60% |\n| 6 | 8 | 50% |"),
    groupedMigration.replace("| 5 | 7 | 60% |", "| 5 | 7 | 60% |\n\n| Extra | Metric |\n| --- | --- |\n| 1 | 2 |"),
    groupedMigration.replace("/pull/6258)", "/pull/6258) — merged"),
    groupedMigration.replace("- **Activation / enablement:**", "- **Activation / enablement:** not proposed"),
    groupedMigration.replace("## Scope\n", "## Scope\n\n- **Population scope:** all projects.\n"),
    groupedMigration.replace("- **Percentage:** Proposed baseline recall, 3 / 5 verified equivalent valid baseline violations in the same scope.", ""),
    groupedMigration.replace("Swagger minus TypeSpec", "TypeSpec minus Swagger"),
    groupedMigration.replace("cases.md#swagger-only-false-positives", "cases.md#missing-anchor"),
    groupedMigration.replace("## Notes", "## Run settings and evidence"),
  ]) {
    const result = verifyMigrationReport(markdown, validCases);
    assert.equal(result.ok, false, markdown);
  }
});

const observedMigration = groupedMigration.replace(
  /\| Shared valid groups \|[\s\S]+?(?=\| Total valid grouped findings \|)/,
  `| Grouped cases (all observations) | 6 | 8 | Per-linter diagnostic multiplicity normalized to the same case key. |
| [Shared case keys](cases.md#shared-cases) (observed) | 4 | 4 | Shared observations include one invalid key, not four verified valid matches. |
| [Swagger-only cases](cases.md#swagger-only-false-positives) (observed) | 2 | 0 | Detailed causes and evidence remain visible here. |
| TypeSpec-only cases (observed) | 0 | 4 | Detailed additional-coverage analysis remains visible here. |
| Total grouped cases (all observations) | 6 | 8 | 4 + 2 = 6; 4 + 4 = 8. |
`,
);

test("detailed observed-group analysis can exceed valid totals without entering valid arithmetic", () => {
  const result = verifyMigrationReport(observedMigration, validCases);
  assert.equal(result.ok, true, result.errors.join("\n"));
});

test("observed-group comparisons require complete labeled partitions and independent arithmetic", () => {
  for (const markdown of [
    observedMigration.replace("| Grouped cases (all observations) | 6 | 8 |", "| Grouped cases (all observations) | 7 | 8 |"),
    observedMigration.replace("(observed) | 4 | 4 |", "(observed) | 3 | 4 |"),
    observedMigration.replace("| TypeSpec-only cases (observed) | 0 | 4 |", "| TypeSpec-only cases (observed) | 1 | 4 |"),
    observedMigration.replace("| Total grouped cases (all observations) | 6 | 8 |", "| Total grouped cases (all observations) | 5 | 8 |"),
    observedMigration.replace("| TypeSpec-only cases (observed) | 0 | 4 | Detailed additional-coverage analysis remains visible here. |\n", ""),
    observedMigration.replace("| 5 | 7 | 60% |", "| 7 | 7 | 60% |")
      .replace("| Total valid grouped findings | 5 | 7 |", "| Total valid grouped findings | 7 | 7 |")
      .replace("5 − 7 = -2", "7 − 7 = 0"),
  ]) {
    const result = verifyMigrationReport(markdown, validCases);
    assert.equal(result.ok, false, markdown);
    assert(result.errors.some((error) => /observed/i.test(error)), result.errors.join("\n"));
  }
});
