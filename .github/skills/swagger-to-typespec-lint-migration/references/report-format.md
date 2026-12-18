# Report format: valid grouped findings

Use this format for new or revised `migration.md` reports. Keep detailed cases
and pinned witnesses in `cases.md`; an editorial revision need not rewrite
historical case evidence. See the [authoring guide](report-authoring/GUIDANCE.md),
[report template](report-authoring/migration.md),
[case template](report-authoring/cases.md), and
[shared glossary](report-authoring/glossary.md).

The verifier also supports the [historical raw-reconciliation format](https://github.com/MaryGao/lint-migration-skills/blob/83a3de87646c588a941f94b347c410462eb8cbd9/.github/skills/swagger-to-typespec-lint-migration/references/report-format.md)
for existing reports ending in `Run settings and evidence`. That compatibility
does not require new reports to retain raw Coverage tables or execution counters.
No corpus rerun or workflow migration is implied.

## Headings and Scope

Use one H1, `# Migration report: ` followed by the unqualified rule in backticks,
then these H2 headings in order:

1. `Scope`
2. `Coverage`
3. `Why diagnostic counts differ`
4. `One-sided cases`
5. `Function-level coverage`
6. `Notes`

Scope maps linked Swagger rule names/codes to the TypeSpec rule. Its
`Implementation` field contains only an implementation PR link. Its
`Activation / enablement` field contains only a specs enablement PR link, or is
empty when none exists. No coverage tracking issue, status prose, or population
scope belongs in these fields.

## Coverage: exactly three metrics

Only this three-column table with one data row belongs in Coverage:

| Swagger valid grouped findings | TypeSpec valid grouped findings | Percentage |
| ---: | ---: | ---: |
| N/A | N/A | N/A |

Replace cells with nonnegative integer valid-group counts and a justified
percentage when established. `N/A` requires a precise explanation in Notes.
Do not add prose, execution counters, formulas, commits, population lines, or a
raw diagnostic table to this section.

## Grouped comparison and analytical detail

Compact Scope/Coverage do not justify stripping useful analysis. Pin the exact
source report requested by the user and retain its substantive explanations,
examples, evidence links, cause categories/subcategories, and comparison limits.
Change counting units and necessary factual qualifications rather than replacing
the analysis with generic rows or an N/A-only ledger.

`Why diagnostic counts differ` uses `Comparison | Swagger | TypeSpec |
Explanation` columns. The [template](report-authoring/migration.md) retains a
detailed observed-group comparison before these required validity rows:

| Comparison | Swagger | TypeSpec | Explanation |
| --- | ---: | ---: | --- |
| Total valid grouped findings | N/A | N/A | Same complete valid populations as Coverage. |
| grouped cases difference | | | N/A until both complete valid totals are known. |

Supporting all-key rows are explicitly named `Grouped cases (all observations)`,
`Shared case keys (observed)`, `Swagger-only cases (observed)`,
`TypeSpec-only cases (observed)`, and `Total grouped cases (all observations)`.
Use one declared key consistently and reconcile shared + one-sided counts
independently for each linter. Preserve the substantive original explanation in
each row, including mechanisms, linked category subtotals, and tracking issues.
Do not include raw occurrence counts or a raw difference.

All-key observations are not valid headline totals. Exclude false positives and
unresolved validity from anything called valid counts or used as a coverage
denominator. Keep precise validity/matching qualifications and supported valid
subtotals in Notes; do not silently substitute subtotals for complete totals.

When complete shared/Swagger-only/TypeSpec-only valid partitions are given,
reconcile their sums independently. Coarse shared case keys do not prove
equivalent valid findings. Many-to-one member totals need deduplication.

Use Swagger minus TypeSpec for the difference and state that sign convention in
Notes. With numeric totals, show the signed equation. If either complete total
is `N/A`, the difference is `N/A`, not a difference of partial subtotals.

## Cases, behaviors, and Notes

`One-sided cases` preserves the detailed `Disposition | Swagger-only |
TypeSpec-only` table: original primary cause categories, indented plain-English
subcategories/mechanisms, useful examples, linked counts, and tracking links
beside the causes. Retain the overlapping comparison/version-limit paragraph;
those tags are not additive cases. Label these supporting counts as observed
keys, not valid totals. Do not replace rich analysis with a few generic rows or
require readers to open `cases.md` for every useful explanation.

Separate Swagger false positives, TypeSpec false positives, rule/resolver issues,
platform/policy gaps, authoring issues, and valid/intentional added coverage as
applicable; cause is not validity. Use fully qualified `owner/repo#number`
tracking references. Historical category labels can remain with their existing
evidence; do not reopen a validity investigation for an editorial refinement.

`Function-level coverage` retains the two columns `Swagger behavior` and
`TypeSpec outcome and limit`, with evidence for every original member rule.

Notes contains:

- **Count basis:** Declared key, requirement/version scope, per-side validity
  exclusions, known valid subtotals, and precise reasons complete counts are `N/A`.
- **Percentage:** Named metric, fraction, scope, validity/matching provenance, and
  approved/proposed status, or the precise reason for `N/A`. A coarse-key ratio
  is not defect recall; a zero denominator is not `100%`.
- **Difference:** Sign convention and the same complete valid totals as Coverage.
- Population scope, candidate/spec commits, material selection/unassessed
  boundaries, suppressions, release/enablement limits, and evidence links.

Do not reconstruct an execution-completeness paragraph or add execution-number
clutter. Leave raw receipts and detailed inventories in linked evidence; include
raw multiplicities in Notes only when useful. Preserve existing source links.
No local-only paths, unresolved template tokens, or unauthorized source material
belong in filled reports.

## Validation

From the repository root:

```powershell
node tools\report-verifier\verify-report.mjs <path-to-migration.md> <path-to-cases.md>
node --test test\report-verifier.test.mjs
git diff --check
```

The verifier checks both supported layouts, modern metric/table constraints,
independent observed/valid arithmetic, signed difference, numeric percentage fraction, Notes
provenance fields, required Scope links, and case anchors. Review validity,
source witnesses, local links, arithmetic, and publication sanitation separately;
syntactic validation cannot establish case correctness.
