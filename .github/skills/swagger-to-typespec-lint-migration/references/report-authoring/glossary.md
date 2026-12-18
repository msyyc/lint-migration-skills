# Shared migration-report glossary

Link this once per report collection. A report's pinned population and actual
counting policy remain authoritative for interpreting its evidence. These
definitions do not retrospectively normalize older evidence or approve a metric.

| Term | Meaning |
| --- | --- |
| Implementation | Rule code/tests exist; record PR, merge target, build, and package availability separately. |
| Enablement | A named repository/ruleset turns the rule on; an implementation merge or development run is not enablement approval. |
| Population | Eligible inputs under a documented, pinned selection policy, including disclosed exclusions and unassessed boundaries. |
| Project | An independently evaluated TypeSpec entrypoint, not necessarily a service or single file. |
| Swagger root | A selected root OpenAPI document; references can cause secondary-root diagnostic occurrences. |
| Raw diagnostic | One emitted occurrence before the declared normalization; state suppression policy and how secondary-root occurrences were attributed. |
| Evidence group / case key | A documented grouping of observations. Historical service/model keys can contain several violations and do not by themselves establish validity or equivalence. |
| Grouped finding | One underlying violation after rule-appropriate deduplication/normalization; do not silently relabel coarse evidence groups as such findings. |
| Valid grouped finding | A confirmed violation of the applicable requirement; excludes false positives and unresolved validity. |
| Shared group | Observed on both sides under the declared key; not necessarily an equivalent valid finding. |
| Equivalent valid finding | Source witnesses show both linters detect the same valid violation under comparable behavior, path/target, scope, and version assumptions. |
| One-sided finding | Observed on only one side; describes neither correctness nor cause. |
| False positive | Does not represent the applicable violation; retain in evidence, exclude from valid totals. |
| Additional valid TypeSpec finding | Confirmed extra violation; does not automatically establish a Swagger defect or increase baseline recall. |
| Intentional difference | Documented deliberate behavior divergence; not automatically a valid violation. |
| Execution completeness | Successfully assessed eligible inputs / eligible inputs; not finding recall or behavior coverage. |
| Swagger baseline recall | Fraction of valid baseline violations equivalently detected in a declared comparable assessed scope. Proposed default: `M / (M + S) × 100`; `M` = verified equivalent valid matches, `S` = valid unmatched baseline violations. No approved universal formula is asserted here. |
| Behavior coverage | Evidence for source-rule predicates, branches, exceptions, and delegated checks, including controls where available; not established solely by corpus recall. |
| Many-to-one migration | Several Swagger rules map to one TypeSpec rule; retain evidence for every member and deduplicate overlapping findings before unique totals. |
| Not established | Existing evidence cannot substantiate the claimed total, validity, equivalence, or conclusion. |
| Not assessed | The named measurement or assessment was not performed/proven by the available evidence. |

## Cause categories and validity

Use the [existing report contract](../report-format.md) for canonical table labels.
One primary cause per one-sided group keeps totals additive. Record validity
separately as **valid**, **false positive**, or **unresolved**; version/scope
limitations can be overlapping tags.

| Cause / disposition | Evidence needed and interpretation |
| --- | --- |
| Swagger false positive | The Swagger observation is invalid under the applicable requirement; explain why. |
| TypeSpec rule / resolver issue | Attribute a missed valid finding or false positive to rule/resolver behavior, with tracking evidence. |
| TypeSpec platform / policy gap | Identify the precise platform restriction or unsettled policy; cause alone does not establish finding validity. |
| TypeSpec spec authoring | Incorrect registration, operation binding, or similar authoring affects analysis; distinguish a real missing API from a misrepresented existing API. |
| Valid finding or intentional difference | State which applies; do not count every intentional difference as a confirmed valid finding. |
| Needs investigation | Validity, cause, or comparability is unresolved. A historical zero in this category does not prove all shared groups are valid equivalent matches. |

TypeSpec false positives are a **validity outcome**, recorded within the relevant
cause category, not a second additive disposition. Missing counterparts or
different versions can prevent comparison without proving either linter wrong.

## Policy and percentage limits

Follow an approved collection policy when available and link it in Notes.
Otherwise explicitly label any formula/matching policy as proposed. Withhold a
final recall percentage when equivalence or validity is incomplete; `M + S = 0`
is `N/A`, not `100%`. Disclose valid but unassessable cases outside any scoped
denominator. Additional findings, execution success, source-behavior coverage,
package availability, and approval remain separate claims.
