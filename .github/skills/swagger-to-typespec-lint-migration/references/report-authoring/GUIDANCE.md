# Proposed guide: evidence-backed migration reports

## Status and files

This is a reusable authoring proposal, not an approved universal coverage formula
or matching algorithm. Follow the [report format](../report-format.md); it
supports concise valid-grouped reporting without converting historical reports.

Copy [migration.md](migration.md) and [cases.md](cases.md), adjust relative links,
and link the [shared glossary](glossary.md). Replace all template tokens in filled
documents. Keep detailed evidence intact when revising an existing report; the
[resource-missing-list example](../../../../../migration-evidence/tasks/resource-missing-list-6356/migration.md)
shows both substantiated subtotals and unresolved complete totals.

**Compact Scope and Coverage do not mean abbreviated analysis.** Pin the exact
source report requested by the user. Preserve its useful analytical prose,
examples, explanations, cause categories/subcategories, tracking links, and
overlapping comparison/version limits. Change counting units and necessary
factual qualifications without replacing rich analysis with generic rows or an
N/A-only ledger. `cases.md` supports the analysis; readers should not have to open
it for every useful explanation.

## Write the report in this order

1. Establish the applicable requirement, original Swagger rules, TypeSpec rule,
   pinned inputs, grouping key, version policy, and retained suppressions.
2. Audit validity separately for each linter. Use a bounded source check where
   needed; do not assume every shared key, authoring issue, platform limitation,
   or intentional difference is a valid finding. An editorial refinement reuses
   established assessments; do not reopen or expand the investigation unless asked.
3. Count distinct valid groups, excluding groups supported only by false-positive
   or unresolved observations. A group containing several diagnostics counts
   once if at least one actual violation is confirmed. Document this case-key
   metric without calling it a count of individual defects.
4. Establish matching separately. A common service/model key can contain different
   violations; different model keys can refer to the same underlying violation.
   Keep both pinned source witnesses and the actual operation/path/version.
5. Reconcile grouped validity before calculating totals, difference, or percentage.
   Audit raw multiplicities independently in supporting evidence, never subtract
   raw false-positive diagnostics from grouped totals.
6. Fill the three Coverage cells last. If complete validity or matching remains
   unresolved, use `N/A` and explain the precise missing evidence in Notes.
   Show known valid subtotals there or as explicitly partial comparison rows,
   rather than inventing complete totals or suppressing useful established counts.

An editorial task reuses recorded execution evidence; this kit does not authorize
corpus runs, implementation changes, issue creation, or enablement.

## Presentation rules

- **Scope:** Map Swagger rule names/codes to the TypeSpec rule. The Implementation
  field contains only an implementation PR link, never a coverage tracking issue.
  Activation / enablement contains only the specs enablement PR link; leave its
  value empty when none exists. Put material status/release qualifications in Notes.
- **Coverage:** One three-column table, one data row: Swagger valid grouped
  findings, TypeSpec valid grouped findings, Percentage. Nothing else: no prose,
  execution counters, formulas, commits, population, or extra headline metrics.
- **Why diagnostic counts differ:** Preserve a detailed comparison table with
  substantive explanations and evidence links. Convert occurrence comparisons
  to one consistent grouped-case unit. Useful all-key observations may remain
  with explicit `(observed)` / `(all observations)` labels and independent
  reconciliation; they are not valid headline totals. Retain the shared-key
  matching caveat. Include separate total valid grouped findings and
  `grouped cases difference` rows; keep precise validity/matching qualifications
  in Notes. Raw counts/difference belong only in Notes or linked evidence.
- **Difference:** Use the same complete valid totals as Coverage, with sign
  convention Swagger minus TypeSpec stated in Notes. If either total is `N/A`,
  the difference is `N/A`; subtracting two known subtotals does not establish a
  difference between complete populations.
- **One-sided cases:** Preserve the original detailed disposition table, including
  primary causes, indented plain-English mechanisms/subcategories, counts linked
  to exact case sections, and tracking links beside the mechanisms. Keep useful
  explanatory examples and overlapping comparison/version limits in this section.
  Label historical category counts as observed keys, not confirmed valid totals.
  Keep validity separate from cause and distinguish both linters' false positives
  from legitimate added coverage. Use plain `0` for zero counts; remove zero-only
  mechanism rows, not useful primary categories.
- **Function-level coverage:** Retain source behavior and exceptions for every
  original Swagger rule in many-to-one migrations; do not sum overlapping members.
- **Notes:** Put population scope, candidate/spec revisions, selection boundaries,
  suppression/version limits, metric definitions, percentage provenance or reason
  for `N/A`, and evidence links here. Do not reconstruct an execution-completeness
  paragraph or add execution-number clutter. Link the existing inventory/receipts.

Use pinned public source links and clickable opaque rule codes. Write external
issues/PRs as `owner/repo#number`, using non-closing wording. Keep existing gaps
visible; a development run proves neither package availability nor approval.

## Proposed percentage method

Use an approved collection policy if one exists. Otherwise a proposed baseline
recall is `M / (M + S) × 100`: `M` is valid baseline violations equivalently
detected by TypeSpec; `S` is valid unmatched baseline violations in the same
comparable assessed scope. Show the metric name, fraction, scope, validity and
matching basis in Notes. Additional TypeSpec findings do not inflate recall.
`M + S = 0` is `N/A`, not `100%`.

A separately named valid-key overlap percentage may be defensible with fully
adjudicated keys, but is not operation/path/version-level recall. Neither a
diagnostic-total ratio nor a coarse shared-key intersection proves recall.
Withhold a percentage when its validity/matching basis is incomplete.

## Validation and publication

- Run the existing report verifier for each filled pair:
  `node tools\report-verifier\verify-report.mjs <migration.md> <cases.md>`.
- Check the three-metric-only Coverage table, link-only Scope fields, Notes
  placement, valid-grouped reconciliation, sign, and percentage provenance.
- Check independent validity, false-positive exclusions, overlapping version tags,
  and many-to-one deduplication. Retain uncertainty without counting it as valid.
- Compare both analytical sections against the pinned source: preserve substantive
  explanations, all original cause categories/subcategories, tracking links and
  comparison caveats, not merely their headings. Reconcile observed grouped keys
  separately from complete valid populations.
- Validate relative links/fragments, Markdown tables, unresolved tokens in filled
  documents, and `git diff --check`. Run targeted existing tests if the verifier
  changes; do not weaken historical checks or add unrelated builds.
- Review the intended publication diff. Publish authorized material only, without
  credentials, personal information, or inaccessible source artifacts.
