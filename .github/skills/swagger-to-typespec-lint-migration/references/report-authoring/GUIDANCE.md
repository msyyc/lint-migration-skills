# Proposed guide: evidence-backed migration reports

## Purpose and status

Answer three questions concisely: does TypeSpec preserve valid Swagger findings,
what meaningful differences remain, and what action or decision is needed?

This is an **authoring proposal for review**, not an approved reporting standard,
coverage formula, matching algorithm, or change to implementation/enablement
workflows. The existing [report-format contract](../report-format.md) still
governs headings, tables, categories, and validation.

## Files and use

- Copy [migration.md](migration.md) and [cases.md](cases.md) for a new report.
- Link the [shared glossary](glossary.md) rather than copying definitions into
  every report. Adjust its relative link when copying templates.
- Replace every template token in filled reports. Use **not established** or
  **not assessed**, with a reason, when evidence is missing; never invent a value.
- Render zero counts as plain `0`, remove zero-only cause subrows, and repeat
  cause/member rows as needed. Point summary links at the relevant case sections;
  retain all six canonical disposition categories.
- Keep detailed case evidence and pinned links intact when revising an existing
  report. The [resource-missing-list example](../../../../../migration-evidence/tasks/resource-missing-list-6356/migration.md)
  illustrates an evidence-limited revision, not a completed recall measurement.
- Reuse a collection's pinned population reference where one exists. If none is
  available, disclose the report-specific selection once in Notes.
- This kit alone does not authorize corpus execution, implementation changes,
  issue creation, or enablement. Follow the task's actual scope and approvals.

## Authoring workflow

1. Map each original Swagger rule/code to the TypeSpec rule. Read source/tests
   where needed to support behavior claims; do not manufacture new run results.
2. Separate implementation PR/merge, package availability, specs enablement PR,
   enabled ruleset, and readiness approval. Date status checks; distinguish them
   from the historical run's state.
3. Establish population, paired inputs, assessed/unassessed counts, run status,
   versions, and suppression policy from existing receipts. For an editorial
   revision, identify inherited results rather than claiming re-execution.
4. Define grouping and matching before calculating coverage. Preserve each
   original rule's evidence in many-to-one migrations.
5. Adjudicate validity independently of cause. Record unknowns explicitly.
6. Reconcile grouped keys and raw multiplicities separately, then write the
   summary. Do not use a model-key intersection as a defect-level match count.
7. Lead with valid grouped totals, a named metric, shared evidence, and functional
   gaps. A total can be **not established** even when all observed groups have a
   cause label. Link supported subsets without calling them complete totals.
8. Validate the filled report and review the exact publication diff.

## Proposed matching and recall method

Use an approved collection policy if one exists. Otherwise the following is a
**proposal**, not evidence that historical reports used it:

- Choose a rule-appropriate violation identity, for example service + original
  behavior + operation/path/property/model + relevant version or version policy.
- Verify that both diagnostics refer to the same violation, with source witnesses
  for the actual operation/path and compatible version/scope. A shared
  `(service, model)` can contain different violations and is insufficient.
- Normalize different grouping granularities before intersection arithmetic.
  Keep the raw-to-group mapping and excluded/unassessable cases auditable.

Proposed **Swagger baseline recall**: `M / (M + S) × 100`.

- `M` is valid Swagger violations with a verified equivalent TypeSpec finding.
- `S` is valid Swagger violations without an equivalent TypeSpec finding in the
  same successfully assessed, comparable scope.
- Additional valid TypeSpec findings do not inflate recall. Never divide the
  two linters' diagnostic totals and label that coverage.
- Show numerator, denominator, unit, scope, and unresolved/unassessed counts.
  If validity or matching is incomplete, withhold a final percentage; use a
  provisional value only when a defensible bounded subset is explicit.
- If `M + S = 0`, report `N/A`, not `100%`; behavior/control evidence still matters.
- Known valid but unassessable findings stay visible outside a scoped denominator.
  Do not silently exclude them or imply complete preservation.

Report **execution completeness** separately: successful eligible inputs /
eligible inputs. It does not measure validity, finding recall, or behavior coverage.

## Validity, causes, and reconciliation

- Validity is **valid**, **false positive**, or **unresolved**. One-sidedness and
  cause categories do not determine validity.
- Distinguish Swagger false positives, TypeSpec false positives, TypeSpec
  rule/resolver issues, platform/policy gaps, spec-authoring issues, and
  additional valid coverage or intentional differences. An intentional difference
  is not automatically a valid violation.
- Use the contract's six canonical disposition rows; record TypeSpec
  false-positive validity within the relevant cause and evidence rows, not as a
  second additive cause. Link tracking issues for nonzero issue categories.
- Under the current contract, collection GETs authored as actions are
  spec-authoring issues, not demonstrated resolver defects. If an editorial-only
  task preserves older category labels, identify that historical classification
  explicitly rather than silently changing evidence or registry membership.
- Assign one primary disposition per one-sided group. Version mismatches and
  overlapping issues are secondary tags, not additional cases or automatic
  deductions from a valid subset.
- Before validity filtering, normalized all-group totals reconcile as
  Swagger = shared + Swagger-only; TypeSpec = shared + TypeSpec-only.
  Reconcile valid subsets independently.
- Reconcile raw diagnostics from receipt/case multiplicities, not grouped counts.
  Attribute secondary-root duplicates once; do not subtract them again.
- For many-to-one mappings, do not add overlapping member-rule groups into a
  unique total without deduplication. Retain each member's behavior/exception
  evidence even when its corpus hit count is zero.

## Presentation within the existing contract

Keep the six required H2 headings and the required table columns/rows. Lead the
Coverage section with valid grouped findings and the named metric. Retain the
required raw Coverage table under a clearly marked **Notes** subheading; mark
the reconciliation table as observation-level Notes. Put versions, commits,
selection mechanics, hashes, and reproduction details in the existing
`Run settings and evidence` section or linked evidence. Do not add a competing
top-level format, repeat a shared baseline/glossary, or retrofit new matching
claims just to populate the template.

Put shared observations and actionable functional gaps before supporting noise.
Link opaque rule codes, detail anchors, and pinned source witnesses. Use
`owner/repo#number` for external GitHub issues/PRs, with non-closing wording.
If source-navigation links do not identify the assessed package build, say so.

## Validation and publication checklist

- [ ] Filled headline totals exclude false positives and unresolved validity, or
      explicitly state that valid totals are not established.
- [ ] Every metric names its unit/scope and distinguishes execution from recall.
- [ ] Every claimed equivalent match has violation-level evidence; coarse keys
      remain labeled as observations.
- [ ] Raw, grouped, one-sided, valid, and per-member counts reconcile separately.
- [ ] Failures, timeouts, unrun inputs, exclusions, version limits, and retained
      suppressions remain visible.
- [ ] Each discrepancy records validity, cause, evidence, and a next action or
      an explicit reason none is required.
- [ ] Known gaps and tracking links remain visible; no development run is
      presented as released-package validation or enablement approval.
- [ ] Existing low/zero-hit control results and behavior evidence are retained;
      missing receipts/results are disclosed, not invented.
- [ ] Run `node tools\report-verifier\verify-report.mjs <migration.md> <cases.md>`
      from the repository root for each filled pair. Unfilled templates are not
      numeric reports and are not passed directly to that verifier.
- [ ] Check relative links/fragments, Markdown tables, arithmetic, unresolved
      placeholders in filled documents, and `git diff --check`.
- [ ] Review only the intended publication files; publish authorized material
      without credentials, personal information, or inaccessible source artifacts.
