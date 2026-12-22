# Proposed guide: evidence-backed migration reports

## Status and files

This is a reusable authoring proposal, not an approved universal coverage formula
or matching algorithm.

Use the [report template](migration.md), retain the report's existing detailed
case evidence, and adjust relative links. Set `CASE_EVIDENCE_FILE` to that evidence
file and adapt its fragment anchors. Link the [shared glossary](#terminology)
from Scope. Replace all template tokens in filled documents. Keep detailed
evidence intact when revising an existing report; the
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
6. Fill the Coverage cells last. If complete validity or matching remains
   unresolved, use `N/A` and explain the precise missing evidence in Notes.
   Show known valid subtotals there or as explicitly partial comparison rows,
   rather than inventing complete totals or suppressing useful established counts.
   Count impacted TypeSpec projects separately from assessed projects, and state
   whether the spec-file count covers all assessed inputs or diagnostic sources.

An editorial task reuses recorded execution evidence; this kit does not authorize
corpus runs, implementation changes, issue creation, or enablement.

## Presentation rules

- **Scope:** Start with an italic sentence: "If any terminology in this report is
  unfamiliar, refer to the shared glossary for definitions." Link "shared glossary"
  to the [Terminology section](#terminology) below; do not repeat it in Notes.
  Map Swagger rule names/codes to the TypeSpec rule. The Implementation PR
  field contains only an implementation PR link, never a coverage tracking issue.
  Enablement PR contains only the specs enablement PR link; leave its
  value empty when none exists. Put material status/release qualifications in Notes.
- **Coverage:** One five-column table, one data row: Swagger valid grouped
  findings, TypeSpec valid grouped findings, Percentage, TypeSpec impacted
  projects, TypeSpec spec files. Count distinct projects with observed diagnostics,
  not every assessed project; identify the project/entrypoint mapping in Notes.
  Use the unique assessed TypeSpec input-file count for spec files and state its
  basis in Notes; report diagnostic-source file counts separately if useful.
  Use `N/A` when the required evidence is unavailable, never substitute service
  counts for projects or diagnostic counts for files. Keep execution counters,
  formulas, commits, and detailed population information in Notes.
- **Why diagnostic counts differ:** Preserve a detailed comparison table with
  substantive explanations and evidence links. Use exactly this row order:
  Equivalent cases; Swagger False positives; TypeSpec False Positives; Functional
  issues; TypeSpec Improvements; Grouped cases (all observations); Raw diagnostics.
  Use grouped-case units for the first six rows and emitted occurrences only for
  Raw diagnostics. For Swagger-specific rows, put `-` in the TypeSpec column;
  for TypeSpec-specific rows, put `-` in the Swagger column. Keep `0` only for
  measured zeroes, not inapplicable cells. Equivalent cases require verified
  equivalent valid findings, not merely shared keys. Label partial false-positive/improvement counts as
  known subtotals and functional cause counts as observations, not validity
  decisions or counts of independent defects. Explain overlaps: these rows need
  not form an additive partition. Retain shared-key and one-sided reconciliation
  in the explanations, with the matching caveat below the table. Put complete
  valid totals, `grouped cases difference`, raw difference, and precise
  validity/matching qualifications in Notes, not extra comparison rows.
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
- **Notes:** Put population scope, impacted-project and spec-file count bases,
  candidate/spec revisions, selection boundaries, suppression/version limits,
  metric definitions, percentage provenance or reason for `N/A`, and evidence
  links here. Distinguish affected source-owning projects from a measured count
  of all compiling projects that emit diagnostics when imports can overlap.
  Do not reconstruct an execution-completeness paragraph or add execution-number
  clutter. Link the existing inventory/receipts.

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

- Check the five-metric Coverage table, impacted-project/spec-file count bases,
  exact seven-row comparison order, italic Scope glossary sentence, link-only
  PR fields, Notes placement, valid-grouped reconciliation, sign, and percentage
  provenance. Verify partial counts and overlapping categories are labeled,
  and inapplicable comparison cells use `-` rather than `0`.
- Check independent validity, false-positive exclusions, overlapping version tags,
  and many-to-one deduplication. Retain uncertainty without counting it as valid.
- Compare both analytical sections against the pinned source: preserve substantive
  explanations, all original cause categories/subcategories, tracking links and
  comparison caveats, not merely their headings. Reconcile observed grouped keys
  separately from complete valid populations.
- Validate relative links/fragments, Markdown tables, unresolved tokens in filled
  documents, and `git diff --check`. The historical report verifier does not cover
  this proposed layout; tooling changes are outside this three-file review.
- Review the intended publication diff. Publish authorized material only, without
  credentials, personal information, or inaccessible source artifacts.

## Terminology

Define each report's actual unit and population in Notes. These shared definitions
do not retrospectively adjudicate evidence or approve a universal formula.

| Term | Meaning |
| --- | --- |
| Implementation PR | The rule's implementation PR. Merge target, package availability, and status belong in Notes if material. |
| Enablement PR | The specs enablement PR. The Scope field contains only its link, or is empty when no PR exists; a development run is not approval. |
| Population | Inputs under a documented pinned selection/version policy, with material exclusions and unassessed boundaries in Notes or linked evidence. |
| TypeSpec impacted projects | Distinct TypeSpec projects associated with observed diagnostics under a stated project/entrypoint mapping, including false positives. Distinguish source-owning projects from all compiling projects that emit diagnostics; neither equals the total assessed population. |
| TypeSpec spec files | Unique TypeSpec input files in the assessed population. State the count basis; diagnostic-source files are a separate subset, not raw diagnostic occurrences. |
| Raw diagnostic | One emitted occurrence before the declared normalization; preserve suppression and secondary-root attribution policy in evidence, not headline counts. |
| Group / case key | A declared grouping unit, such as service/model. One key can contain several diagnostics or violations. |
| Observed grouped cases | All distinct emitted case keys before validity filtering. These can support detailed comparison/disposition tables when clearly labeled, but are not confirmed valid totals or a coverage denominator. |
| Valid grouped finding | A distinct declared key with at least one evidence-backed violation of the applicable requirement. Exclude keys supported only by false positives or unresolved validity. A case-key count is not automatically an individual-defect count. |
| Known valid subtotal | Confirmed valid groups within incompletely adjudicated evidence. A useful lower bound, not a complete total or a basis for a complete-population difference. |
| Shared group | Observed on both sides under the key; does not itself establish either side's validity or equivalent violations. |
| Equivalent valid finding | Source witnesses prove the same valid violation under comparable behavior, path/target, scope, and version assumptions. Different model keys can still refer to one underlying violation. |
| One-sided finding | Observed on one side under the grouping key; observation does not determine correctness or cause. |
| False positive | Does not represent the applicable violation. Retain evidence; exclude it from valid totals, difference, and percentage. |
| Additional valid TypeSpec finding | A confirmed extra violation, potentially at an intentionally stronger scope/path; does not automatically prove a Swagger defect. |
| Intentional difference | Deliberate behavior divergence; count it as valid only when the reported violation is established under the declared requirement. |
| grouped cases difference | Complete valid Swagger groups minus complete valid TypeSpec groups, using Coverage's populations. Positive means more Swagger findings. If either total is unknown, the difference is `N/A`. |
| Percentage | A named metric with a documented fraction, scope, validity and matching basis in Notes. It is not the ratio of the two linters' totals. |
| Swagger baseline recall | Fraction of valid baseline violations equivalently detected in comparable assessed scope. Proposed default: `M / (M + S) × 100`; `M` = valid equivalent matches, `S` = valid unmatched baseline violations. Not an approved universal standard. |
| Valid-key overlap | A separately named key-level measurement, requiring adjudicated key validity; not operation/path/version-level recall. |
| Behavior coverage | Evidence for source-rule predicates, branches, exceptions, and delegated checks, including controls where available. |
| Many-to-one migration | Several Swagger rules map to one TypeSpec rule; retain member evidence and deduplicate overlaps before unique totals. |
| - | The comparison cell does not apply to that linter. This is not a measured zero. |
| 0 | A measured zero for an applicable count. |
| N/A | The requested measurement is not established. Notes must state the precise reason and useful known valid subtotals, not silently replace unknowns with zero. |

### Validity is separate from cause

Swagger false positives, TypeSpec rule/resolver issues, platform/policy gaps,
spec-authoring issues, and additional coverage describe different causes or
outcomes. For each case, record **valid**, **false positive**, or **unresolved**
independently for each linter. A cause category is not an automatic validity filter.

An existing HTTP collection GET can invalidate a missing-GET finding despite an
authoring/registration issue. Conversely, a diagnostic bound to the wrong model
can still identify a real child resource missing LIST. Inspect the actual path
and requirement. A shared key or an absence in the selected Swagger version is
not enough to decide validity.

Use one primary cause per group; keep version/scope overlaps as non-additive
tags. Reconcile raw occurrences separately from grouped validity. Withhold an
unsupported percentage, including when a denominator is zero. Keep package
availability, enablement, and approval distinct from development evidence.
