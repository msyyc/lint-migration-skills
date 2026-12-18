# Shared migration-report glossary

Link this once per report collection. Define the report's actual unit and
population in Notes; these definitions do not retrospectively adjudicate evidence
or approve a universal formula.

| Term | Meaning |
| --- | --- |
| Implementation | The rule's implementation PR. Merge target, package availability, and status belong in Notes if material. |
| Activation / enablement | The specs enablement PR. The Scope field contains only its link, or is empty when no PR exists; a development run is not approval. |
| Population | Inputs under a documented pinned selection/version policy, with material exclusions and unassessed boundaries in Notes or linked evidence. |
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
| N/A | The requested measurement is not established/applicable. Notes must state the precise reason and useful known valid subtotals, not silently replace unknowns with zero. |

## Validity is separate from cause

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
