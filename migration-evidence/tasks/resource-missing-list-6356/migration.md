# Migration report: `resource-missing-list`

## Scope

- **Swagger rules:** [`NestedResourcesMustHaveListOperation / R4015`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/NestedResourcesMustHaveListOperation.ts), [`TopLevelResourcesListByResourceGroup / R4016`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/TopLevelResourcesListByResourceGroup.ts), [`TopLevelResourcesListBySubscription / R4017`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/TopLevelResourcesListBySubscription.ts).
- **TypeSpec rule:** [`resource-missing-list`](https://github.com/Azure/typespec-azure/blob/d0ec0f0542435993d0d303fd37cd3c6b22dc59e9/packages/typespec-azure-resource-manager/src/rules/resource-missing-list.ts).
- **Implementation:** [Azure/typespec-azure#6258](https://github.com/Azure/typespec-azure/pull/6258), merged into `release/december-2026`; coverage tracking: [Azure/typespec-azure#6356](https://github.com/Azure/typespec-azure/issues/6356).
- **Activation / enablement:** Explicitly enabled for the recorded development run; opt-in, not default-enabled in the shared public ARM ruleset at the assessed specs revision. Specs enablement is separate: [Azure/azure-rest-api-specs#49041](https://github.com/Azure/azure-rest-api-specs/pull/49041) is **open, draft**, targeting `main` (status checked 2026-12-18).
- **Population scope:** Existing full eligible public ARM paired population; selection boundaries are in Notes below. This editorial revision reuses the published evidence, not a new corpus run.

## Coverage

- **Swagger valid grouped findings: not established as a total.** The evidence confirms [3 Bicep-resource missing-LIST cases](cases.md#swagger-only-spec-authoring-unregistered-bicep-resources-6372), but does not adjudicate every shared model key at violation level.
- **TypeSpec valid grouped findings: not established as a total.** [73 TypeSpec-only model keys](cases.md#typespec-only-valid-findings) are classified as valid findings **or intentional differences** in the existing evidence; this is not a normalized count of comparable valid violations.
- **Swagger baseline recall: not assessed.** Equivalent valid matches and valid unmatched baseline violations have not been established at operation/path/version level. The proposed recall method in the [shared glossary](../../../.github/skills/swagger-to-typespec-lint-migration/references/report-authoring/glossary.md) cannot be applied to the coarse keys; neither `43 / 47` nor a ratio of diagnostic totals is proven recall.
- **Shared observations:** [43 shared `(service, model)` keys](cases.md#shared-cases), not 43 verified equivalent valid findings.
- **Functional gaps / next actions:** Correct [unregistered resources](https://github.com/Azure/typespec-azure/issues/6372) and [cross-model bindings](https://github.com/Azure/typespec-azure/issues/6301); retain the [parent-action GET limitation](https://github.com/Azure/typespec-azure/issues/5886) and [version-view limitation](https://github.com/Azure/typespec-azure/issues/5875). No release-readiness or enablement approval follows from this report.

**Execution completeness (recorded paired scope):** 497 / 497 TypeSpec projects and 750 / 750 mapped Swagger roots assessed; 0 compiler/HTTP-analysis errors, Swagger failures, timeouts, or unrun mapped roots. Outside that pairing, 296 unmapped roots and 120 supplemental README-default files remain unassessed, not clean results.

### Notes: diagnostic totals retained for the report contract

These are raw occurrences, **not valid grouped findings**.

| Evidence | Nested ([R4015](#scope)) | Top-level RG ([R4016](#scope)) | Top-level Sub ([R4017](#scope)) | Total |
| --- | ---: | ---: | ---: | ---: |
| Swagger | 64 | 4 | 14 | 82 |
| TypeSpec | — | — | — | 256 |

Candidate: [`b8aa8389`](https://github.com/Azure/typespec-azure/commit/b8aa8389eabb74165b8dda4a6df1d8b2ae69350c) (merged as [`d0ec0f05`](https://github.com/Azure/typespec-azure/commit/d0ec0f0542435993d0d303fd37cd3c6b22dc59e9)) | Public specs `main`: [`9996ffa6`](https://github.com/Azure/azure-rest-api-specs/commit/9996ffa6a62e665a11e5acb40beee696ab46c5b5) | [Recorded population and evidence](cases.md): 497 projects / 750 mapped roots.

## Why diagnostic counts differ

**Notes — observation-level reconciliation, before validity filtering.** These totals retain the original evidence's `(service, model)` grouping.

| Comparison | Swagger | TypeSpec | Explanation |
|---|---:|---:|---|
| Raw diagnostics | 82 | 256 | Swagger reports per root/rule; TypeSpec reports per missing collection path/resolved model. Case-row multiplicities reconcile independently: Swagger 44 shared + 38 one-sided = 82; TypeSpec 62 shared + 194 one-sided = 256. |
| [Shared case keys](cases.md#shared-cases) | 43 | 43 | Both linters mention the same service/model; equivalence and validity are not established for every violation within those keys. |
| [Swagger-only cases](cases.md#swagger-only-false-positives) | 29 | 0 | [25 false positives](cases.md#swagger-only-false-positives) + [4 spec-authoring cases](cases.md#swagger-only-spec-authoring); not 29 confirmed misses. |
| TypeSpec-only cases | 0 | 147 | [50 platform/policy](cases.md#typespec-only-platform-and-policy-gaps) + [24 spec-authoring](cases.md#typespec-only-spec-authoring) + [73 valid/intentional](cases.md#typespec-only-valid-findings). Cause categories are not validity totals. |
| Total grouped cases | 72 | 190 | Swagger: 43 + 29 = 72; TypeSpec: 43 + 147 = 190. No cross-member sum is used to infer unique valid findings. |
| Raw difference | | | Swagger minus TypeSpec: **82 − 256 = -174**; not a coverage metric. |

Matching grouped totals do not imply individual diagnostics pair, and shared `(service, model)` keys do not establish operation-level, path-level, or API-version-level parity.

## One-sided cases

There are **29 Swagger-only** and **147 TypeSpec-only** `(service, model)` keys. The table preserves historical dispositions; **TypeSpec false-positive totals are not separately established**, and zero tracked rule/resolver issues does not prove zero false positives.

| Disposition | Swagger-only | TypeSpec-only |
|---|---:|---:|
| **Swagger false positive** | **[25](cases.md#swagger-only-false-positives)** | 0 |
| &nbsp;&nbsp;↳ Existing collection GET missed by Swagger helper or false RG-scope PUT | [18](cases.md#swagger-only-fp-existing-collection-get) | 0 |
| &nbsp;&nbsp;↳ Non-resource payload, collection wrapper, or PATCH/DELETE-only model | [7](cases.md#swagger-only-fp-non-resource-models) | 0 |
| **TypeSpec rule / resolver issue** | 0 | 0 |
| **TypeSpec platform / policy gap** | 0 | **[50](cases.md#typespec-only-platform-and-policy-gaps)** |
| &nbsp;&nbsp;↳ Existing collection GET authored as parent action/routed operation ([Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886)); historical category, not proof of a missing HTTP GET or resolver defect | 0 | [43](cases.md#typespec-only-platform-and-policy-gaps-parent-action-gets-5886) |
| &nbsp;&nbsp;↳ Declaration-view vs. selected version ([Azure/typespec-azure#5875](https://github.com/Azure/typespec-azure/issues/5875)); not proof of a Swagger miss | 0 | [7](cases.md#typespec-only-platform-and-policy-gaps-versioning-5875) |
| **TypeSpec spec authoring** ([Azure/typespec-azure#6300](https://github.com/Azure/typespec-azure/issues/6300)) | **[4](cases.md#swagger-only-spec-authoring)** | **[24](cases.md#typespec-only-spec-authoring)** |
| &nbsp;&nbsp;↳ Unregistered Bicep-confirmed resources skipped by TypeSpec ([Azure/typespec-azure#6372](https://github.com/Azure/typespec-azure/issues/6372)); fix registration | [3](cases.md#swagger-only-spec-authoring-unregistered-bicep-resources-6372) | 0 |
| &nbsp;&nbsp;↳ Child/non-resource sub-route bound to parent via lifecycle template; fix bindings ([Azure/typespec-azure#6301](https://github.com/Azure/typespec-azure/issues/6301), [Azure/typespec-azure#6303](https://github.com/Azure/typespec-azure/issues/6303), [Azure/typespec-azure#6379](https://github.com/Azure/typespec-azure/issues/6379)) | [1](cases.md#swagger-only-spec-authoring-cross-model-split-6301) | [24](cases.md#typespec-only-spec-authoring-wrong-operation-binding-6301-6303-6379) |
| **Valid finding or intentional difference** | 0 | **[73](cases.md#typespec-only-valid-findings)** |
| &nbsp;&nbsp;↳ Tenant scope: no tenant exception per [Azure/typespec-azure#6307](https://github.com/Azure/typespec-azure/issues/6307) | 0 | [18](cases.md#typespec-only-valid-tenant-scoped) |
| &nbsp;&nbsp;↳ Extension scope | 0 | [22](cases.md#typespec-only-valid-extension-scoped) |
| &nbsp;&nbsp;↳ Singleton/fixed-segment resources | 0 | [18](cases.md#typespec-only-valid-singleton-resources) |
| &nbsp;&nbsp;↳ Exact containing path rather than accepting a collection GET at another scope | 0 | [15](cases.md#typespec-only-valid-exact-path-checks) |
| **Needs investigation** | 0 | 0 |
| **Total (unique cases)** | **29** | **147** |

*Comparison limits:* **14** TypeSpec-only keys lack a model definition in the selected Swagger version: 7 in [Azure/typespec-azure#5875](https://github.com/Azure/typespec-azure/issues/5875), 2 overlapping with [Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886) / [Azure/typespec-azure#6379](https://github.com/Azure/typespec-azure/issues/6379), and 5 in older stable snapshots. These are overlapping tags, not additional cases or an automatic subtraction from the 73. Zero historically unclassified cases does not resolve validity or fine-grained matching. The 43 parent-action GET cases retain their original category to keep the detailed evidence intact; the current authoring contract treats this mechanism as spec authoring.

## Function-level coverage

This preserves the original behavior assessment, not a new execution or defect-level parity claim.

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| Nested resource LIST ([R4015](#scope)) | **Covered for resolved resources** — checks child resources with a service GET or PUT; requires a registered LIST at the parent collection path. Action/routed GETs remain a limitation ([Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886)). |
| RG-scoped top-level LIST ([R4016](#scope)) | **Covered for resolved resources** — requires the exact RG collection path; avoids the documented Swagger helper/sub-route false positives. |
| Subscription-scoped top-level LIST ([R4017](#scope)) | **Covered for resolved resources** — requires the exact subscription collection path; additional scopes are assessed separately below. |
| Accept a collection GET returning the model at another scope | **Different** — TypeSpec requires the exact containing/parent path; [15 model keys](cases.md#typespec-only-valid-exact-path-checks) illustrate the difference. |
| Skip fixed-segment singletons and non-RG/non-subscription scopes | **Different** — TypeSpec also checks singleton, tenant, and extension scopes; these extra findings are not automatically bugs. |
| Legacy/custom models without ARM resource registration | **Not covered** — the [3 Bicep-resource cases](cases.md#swagger-only-spec-authoring-unregistered-bicep-resources-6372) remain skipped pending spec registration fixes ([Azure/typespec-azure#6372](https://github.com/Azure/typespec-azure/issues/6372)). |

## Run settings and evidence

- **Tools / Notes:** Recorded candidate build `b8aa8389`, declaration view, no-emit, source suppressions retained; 5,034 / 5,034 TypeSpec inputs hash-verified. Swagger: `autorest@3.8.0`, explicit `@autorest/core@3.10.9`, validator `2.2.4`, rulesets `2.2.6`, README suppressions off; 467 hash-verified reused + 283 fresh/mid-run verified explicit-core receipts. The 26 secondary `Microsoft.Network` occurrences were attributed without double-counting, not subtracted again from 82. Swagger source links in Scope are pinned navigation references, not the recorded npm build identity.
- **Selection / Notes:** Existing entrypoint-role audit excluded 138 data-plane and 17 shared/model-only entrypoints. The 750 mapped latest-version Swagger roots are within an inventory of 1,046; the other 296 roots have no TypeSpec mapping. A separate 120 supplemental README-default files (119 path-bearing, 1 no-path) are outside that inventory and were not assessed. These boundaries prevent an all-Swagger-input completeness claim.
- **Evidence / Notes:** [Unchanged detailed cases and pinned dual source links](cases.md); [original report at its evidence revision](https://github.com/MaryGao/lint-migration-skills/blob/5936b4940d37c9511d3e2f10afd69da0473ce759/migration-evidence/tasks/resource-missing-list-6356/migration.md). That report records passing violating/compliant controls on both sides, excluded from counts; raw receipts, stdout logs, hashes, and exact control invocations are not published here and were not re-executed for this revision. The compiler package version is not stated in the published evidence. Grouping and recall methods in the [proposed guidance](../../../.github/skills/swagger-to-typespec-lint-migration/references/report-authoring/GUIDANCE.md) are not an approved standard or retrospectively verified matching algorithm; release availability and readiness remain unvalidated by this development run.
