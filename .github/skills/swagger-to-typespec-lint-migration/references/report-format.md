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

## Valid-grouped comparison

`Why diagnostic counts differ` uses these columns:

| Comparison | Swagger | TypeSpec | Explanation |
| --- | ---: | ---: | --- |
| Shared valid groups | N/A | N/A | Assess each side's validity separately from equivalence. |
| Known valid one-sided groups | 0 | 0 | Illustrative subtotals only; use actual case evidence. |
| Total valid grouped findings | N/A | N/A | Same complete valid populations as Coverage. |
| grouped cases difference | | | N/A until both complete valid totals are known. |

The total and difference rows are required; supporting valid-group rows can be
adapted to the evidence. Put shared evidence and functional gaps first. Exclude
false positives and unresolved validity from valid counts; do not include raw
diagnostic rows or unfiltered group totals. Optional partial rows must be named
as known subtotals, not silently substituted for complete totals.

When complete shared/Swagger-only/TypeSpec-only valid partitions are given,
reconcile their sums independently. Coarse shared case keys do not prove
equivalent valid findings. Many-to-one member totals need deduplication.

Use Swagger minus TypeSpec for the difference and state that sign convention in
Notes. With numeric totals, show the signed equation. If either complete total
is `N/A`, the difference is `N/A`, not a difference of partial subtotals.

## Cases, behaviors, and Notes

`One-sided cases` briefly links each material discrepancy to evidence and action.
Use a concise table, for example `Cause / validity | Evidence | Action`. Separate
Swagger false positives, TypeSpec false positives, rule/resolver issues,
platform/policy gaps, authoring issues, and valid/intentional added coverage as
applicable. These are not interchangeable with validity. Keep tracking links
for actual gaps; use fully qualified `owner/repo#number` references.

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
matching totals, signed difference, numeric percentage fraction, Notes
provenance fields, required Scope links, and case anchors. Review validity,
source witnesses, local links, arithmetic, and publication sanitation separately;
syntactic validation cannot establish case correctness.
