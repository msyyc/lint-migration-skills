# Migration report: `resource-missing-list`

## Scope

*If any terminology in this report is unfamiliar, refer to the [shared glossary](../../../.github/skills/swagger-to-typespec-lint-migration/references/report-authoring/GUIDANCE.md#terminology) for definitions.*

- **Swagger rules:** [`NestedResourcesMustHaveListOperation / R4015`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/NestedResourcesMustHaveListOperation.ts), [`TopLevelResourcesListByResourceGroup / R4016`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/TopLevelResourcesListByResourceGroup.ts), [`TopLevelResourcesListBySubscription / R4017`](https://github.com/Azure/azure-openapi-validator/blob/55717c46eebaa1e25b403510c9f131f3aaa395e9/packages/rulesets/src/native/legacyRules/TopLevelResourcesListBySubscription.ts).
- **TypeSpec rule:** [`resource-missing-list`](https://github.com/Azure/typespec-azure/blob/d0ec0f0542435993d0d303fd37cd3c6b22dc59e9/packages/typespec-azure-resource-manager/src/rules/resource-missing-list.ts).
- **Implementation PR:** [Azure/typespec-azure#6258](https://github.com/Azure/typespec-azure/pull/6258)
- **Enablement PR:** [Azure/azure-rest-api-specs#49041](https://github.com/Azure/azure-rest-api-specs/pull/49041)

## Coverage

| Swagger valid grouped findings | TypeSpec valid grouped findings | Percentage | TypeSpec impacted projects | TypeSpec spec files |
| ---: | ---: | ---: | ---: | ---: |
| N/A | N/A | N/A | 73 | 5,034 |

## Why diagnostic counts differ

Supporting observations use `(service, model)` keys before validity filtering;
they are not the valid Coverage totals. Partial subtotals and functional cause
categories can overlap; do not sum the first five rows.

| Comparison | Swagger | TypeSpec | Explanation |
| --- | ---: | ---: | --- |
| Equivalent cases | N/A | N/A | The [43 shared case keys](cases.md#shared-cases) mean both linters report at least one missing-LIST diagnostic for that service/model, not that they detect the same valid violation. Complete validity and operation/path/version matching remain unestablished; the certificate case in Notes also crosses model keys. |
| Swagger False positives | 25 (known subtotal) | - | [25 confirmed Swagger-only false positives](cases.md#swagger-only-false-positives): 18 existing-GET/helper or false RG-scope cases and 7 non-resource cases. Shared-key validity is incomplete, so this is not a complete Swagger false-positive total. |
| TypeSpec False Positives | - | 43 (known subtotal) | The [43 parent-action/routed-GET cases](cases.md#typespec-only-platform-and-policy-gaps-parent-action-gets-5886) have an HTTP collection GET at the exact reported path ([Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886)); these are not missing HTTP GETs. Other authoring, versioning, and shared-key observations remain independently subject to validity assessment. |
| Functional issues | 4 (observed) | 74 (observed) | Historical cause groups, not independent defect or valid-finding totals: [4 Swagger-only spec-authoring cases](cases.md#swagger-only-spec-authoring) ([Azure/typespec-azure#6372](https://github.com/Azure/typespec-azure/issues/6372), [Azure/typespec-azure#6301](https://github.com/Azure/typespec-azure/issues/6301)); [50 TypeSpec-only platform/policy groups](cases.md#typespec-only-platform-and-policy-gaps) ([Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886), [Azure/typespec-azure#5875](https://github.com/Azure/typespec-azure/issues/5875)) + [24 authoring groups](cases.md#typespec-only-spec-authoring) ([Azure/typespec-azure#6301](https://github.com/Azure/typespec-azure/issues/6301), [Azure/typespec-azure#6303](https://github.com/Azure/typespec-azure/issues/6303), [Azure/typespec-azure#6379](https://github.com/Azure/typespec-azure/issues/6379)). Includes the 43 TypeSpec false-positive groups above and four valid TypeSpec groups explained in Notes; cause and validity are separate. |
| TypeSpec Improvements | - | 73 (known subtotal) | [73 valid/intentional TypeSpec-only groups](cases.md#typespec-only-valid-findings): 18 tenant-scoped + 22 extension-scoped + 18 singleton/fixed-segment + 15 exact-containing-path checks. These establish useful additional scope/path coverage, not equivalent Swagger baseline matches. |
| Grouped cases (all observations) | 72 | 190 | Unique `(service, model)` keys: Swagger 43 shared + 29 Swagger-only = 72; TypeSpec 43 shared + 147 TypeSpec-only = 190. Swagger-only: 25 false positives + 4 authoring groups. TypeSpec-only: 50 platform/policy + 24 authoring + 73 valid/intentional groups; 0 unclassified dispositions. One model key can contain several distinct violations. |
| Raw diagnostics | 82 | 256 | Swagger emits per-root-document, per-rule occurrences (64 nested + 4 RG + 14 subscription), after attributing 26 secondary cross-referenced `Microsoft.Network` diagnostics without double-counting. TypeSpec emits per missing collection path per resolved resource model in declaration view. Raw occurrences are not grouped findings or validity totals. |

Matching grouped totals do not imply individual diagnostics pair, and shared
`(service, model)` keys do not establish operation-level, path-level, or
API-version-level parity.

## One-sided cases

Grouping diagnostics by `(service, model)` produces **29 Swagger-only** and
**147 TypeSpec-only** observed cases alongside **43** shared case keys. The
historical dispositions below are not confirmed valid totals.

| Disposition | Swagger-only | TypeSpec-only |
|---|---:|---:|
| **Swagger false positive** | **[25](cases.md#swagger-only-false-positives)** | 0 |
| &nbsp;&nbsp;↳ Existing collection GET missed by Swagger helper or false RG-scope PUT | [18](cases.md#swagger-only-fp-existing-collection-get) | 0 |
| &nbsp;&nbsp;↳ Non-resource payload, collection wrapper, or PATCH/DELETE-only model not in Bicep | [7](cases.md#swagger-only-fp-non-resource-models) | 0 |
| **TypeSpec rule / resolver issue** | 0 | 0 |
| **TypeSpec platform / policy gap** | 0 | **[50](cases.md#typespec-only-platform-and-policy-gaps)** |
| &nbsp;&nbsp;↳ Collection GET authored as parent action or routed operation ([Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886)) | 0 | [43](cases.md#typespec-only-platform-and-policy-gaps-parent-action-gets-5886) |
| &nbsp;&nbsp;↳ Declaration-view vs. version-snapshot linting ([Azure/typespec-azure#5875](https://github.com/Azure/typespec-azure/issues/5875)) | 0 | [7](cases.md#typespec-only-platform-and-policy-gaps-versioning-5875) |
| **TypeSpec spec authoring** ([Azure/typespec-azure#6300](https://github.com/Azure/typespec-azure/issues/6300)) | **[4](cases.md#swagger-only-spec-authoring)** | **[24](cases.md#typespec-only-spec-authoring)** |
| &nbsp;&nbsp;↳ Unregistered Bicep-confirmed ARM resource (`CustomAzureProxyResource<false>` / `arm-custom-resource-no-key`) ([Azure/typespec-azure#6372](https://github.com/Azure/typespec-azure/issues/6372)) | [3](cases.md#swagger-only-spec-authoring-unregistered-bicep-resources-6372) | 0 |
| &nbsp;&nbsp;↳ Non-resource or child sub-route bound to parent model via lifecycle template ([Azure/typespec-azure#6301](https://github.com/Azure/typespec-azure/issues/6301), [Azure/typespec-azure#6303](https://github.com/Azure/typespec-azure/issues/6303), [Azure/typespec-azure#6379](https://github.com/Azure/typespec-azure/issues/6379)) | [1](cases.md#swagger-only-spec-authoring-cross-model-split-6301) | [24](cases.md#typespec-only-spec-authoring-wrong-operation-binding-6301-6303-6379) |
| **Valid finding or intentional difference** | 0 | **[73](cases.md#typespec-only-valid-findings)** |
| &nbsp;&nbsp;↳ Tenant-scoped resource missing LIST (no tenant exception per [Azure/typespec-azure#6307](https://github.com/Azure/typespec-azure/issues/6307)) | 0 | [18](cases.md#typespec-only-valid-tenant-scoped) |
| &nbsp;&nbsp;↳ Extension-scoped resource missing LIST at extension path | 0 | [22](cases.md#typespec-only-valid-extension-scoped) |
| &nbsp;&nbsp;↳ Singleton or fixed-segment resource missing LIST | 0 | [18](cases.md#typespec-only-valid-singleton-resources) |
| &nbsp;&nbsp;↳ Missing LIST at exact containing path (Swagger accepts collection GET at a different scope) | 0 | [15](cases.md#typespec-only-valid-exact-path-checks) |
| **Needs investigation** | 0 | 0 |
| **Total (unique observed cases)** | **29** | **147** |

*Comparison limit (overlapping, not additional cases):* **14** TypeSpec-only
cases have no matching model definition in the selected Swagger version (7 in
[Azure/typespec-azure#5875](https://github.com/Azure/typespec-azure/issues/5875),
2 overlapping with [Azure/typespec-azure#5886](https://github.com/Azure/typespec-azure/issues/5886)
/ [Azure/typespec-azure#6379](https://github.com/Azure/typespec-azure/issues/6379),
and 5 in older stable Swagger snapshots); version mismatch alone is not proof
of a Swagger miss or versioning bug.

## Function-level coverage

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| Nested resource LIST ([R4015](#scope)) | **Covered for resolved resources** — checks child resources with service GET/PUT, requiring registered LIST at the parent collection path; action/routed GETs remain a limitation. |
| RG-scoped top-level LIST ([R4016](#scope)) | **Covered for resolved resources** — requires the exact RG collection path; the recorded Swagger helper/sub-route false positives are not valid baseline misses. |
| Subscription-scoped top-level LIST ([R4017](#scope)) | **Covered for resolved resources** — requires the exact subscription collection path. |
| Accept a collection GET at another scope; skip singleton/tenant/extension paths | **Different** — TypeSpec checks exact containing paths and these additional scopes; the detailed cases establish actual missing paths, not validity merely from an intentional-difference label. |
| Custom models without ARM resource registration | **Not covered** — the three confirmed unregistered resources remain skipped pending spec fixes. |

## Notes

- **Count basis:** Distinct `(service, model)` keys with at least one confirmed missing-LIST violation under the assessed rule's scope/path policy. This is a grouped-key metric, not an operation/path/version-level defect count. Complete totals remain unestablished; confirmed subtotals exclude false positives and unresolved validity.
- **TypeSpec impact and files:** **73 impacted source-owning projects** out of **497 assessed projects**. Derived from the 190 TypeSpec-observed groups in [TypeSpec-only and shared case evidence](cases.md#typespec-only-platform-and-policy-gaps): deduplicate their TypeSpec source-column paths, then map each to its nearest ancestor containing both `main.tsp` and `tspconfig.yaml` in the pinned specs tree. These groups reference **189 distinct diagnostic-source files**. This counts observed source owners, including false positives, not confirmed-valid impacted projects or a fresh measurement of all compiling projects that may import those sources. **5,034 unique assessed TypeSpec input files** is the full population count retained in the [pinned source report](https://github.com/msyyc/lint-migration-skills/blob/3247f7a2ca3bdbee8938bd500a6a4c202f5aa846/migration-evidence/tasks/resource-missing-list-6356/migration.md#coverage), not the number of files with diagnostics.
- **Swagger subtotal: 4.** The [three explicitly confirmed Bicep resources](cases.md#swagger-only-spec-authoring-unregistered-bicep-resources-6372) plus [the certificate child case](cases.md#swagger-only-spec-authoring-cross-model-split-6301). The pinned [Swagger certificate PUT](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/stable/2026-11-01/openapi.json#L3321) has no collection GET, and the corresponding [Bicep resource reference](https://learn.microsoft.com/en-us/azure/templates/microsoft.recoveryservices/2026-11-01/vaults/certificates) confirms it is a real child resource. Subtracting the 25 confirmed Swagger-only false-positive **groups** from 72 observed groups leaves 47 candidates, not 47 proven valid findings: the 43 shared keys have not all been adjudicated.
- **TypeSpec subtotal: 77 = 73 + 3 + 1.** The [73 detailed cases](cases.md#typespec-only-valid-findings) explicitly document missing LIST under the intended tenant/extension/singleton/exact-path checks: 18 + 22 + 18 + 15. The version-category [ComputePlacementScoresBase](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/compute/resource-manager/Microsoft.Compute/Recommender/PlacementScoresBase.tsp#L37), [SkuMixPlacementBase](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/compute/resource-manager/Microsoft.Compute/Recommender/SkuMixPlacementBase.tsp#L21), and [UpgradePreferences](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/UpgradePreferences.tsp#L18) are three additional singleton resources with Read and no LIST in their operation interfaces, valid under the assessed singleton policy despite absent Swagger counterparts. Finally, the [`Vault` authoring-category case](cases.md#typespec-only-spec-authoring-wrong-operation-binding-6301-6303-6379) reports the actual missing certificate collection LIST described above. These are disjoint model keys, counted once each.
- **Why complete totals remain N/A:** The 43 shared keys are observations, not validity decisions. For `GroupContract`, the pinned [Swagger collection GET](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/stable/2024-05-01/apimgroups.json#L379) already exists; TypeSpec authors it as [an action](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L289) while [binding the user PUT to `GroupContract`](https://github.com/Azure/azure-rest-api-specs/blob/9996ffa6a62e665a11e5acb40beee696ab46c5b5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L333). This is not proof of a missing HTTP collection GET. Likewise, the historical 50 platform/policy and 24 authoring keys are not validity totals: existing-GET witnesses cannot automatically count as valid, three of seven version keys are substantiated above, and one binding case is a real child-path violation. Other keys need independent path/validity assessment.
- **Percentage:** N/A. Proposed Swagger baseline recall requires equivalent valid matches / all valid baseline violations in comparable assessed scope. Complete baseline validity and matching remain unresolved; neither `43 / 47` nor a diagnostic-total ratio is supported recall. The certificate case also shows that matching only identical model keys can miss a cross-model match. The [methodology remains a proposal](../../../.github/skills/swagger-to-typespec-lint-migration/references/report-authoring/GUIDANCE.md).
- **Difference:** Swagger minus TypeSpec, using the same complete valid grouped totals as Coverage. Both are N/A, so their difference is N/A; subtracting the partial subtotals would not establish a complete-population difference.
- **Raw difference:** Swagger minus TypeSpec: 82 - 256 = -174 emitted occurrences. This is not a difference between valid grouped findings.
- **Population scope:** Existing full eligible public ARM TypeSpec / mapped-Swagger pairing. Unmapped Swagger roots and supplemental README-default inputs remain unassessed; data-plane and shared/model-only entrypoints are excluded. The [`msyyc/main@3247f7a2` source report](https://github.com/msyyc/lint-migration-skills/blob/3247f7a2ca3bdbee8938bd500a6a4c202f5aa846/migration-evidence/tasks/resource-missing-list-6356/migration.md) retains the detailed inventory and selection boundaries.
- **Revisions and run policy:** Candidate [`b8aa8389`](https://github.com/Azure/typespec-azure/commit/b8aa8389eabb74165b8dda4a6df1d8b2ae69350c), merged as [`d0ec0f05`](https://github.com/Azure/typespec-azure/commit/d0ec0f0542435993d0d303fd37cd3c6b22dc59e9); specs [`9996ffa6`](https://github.com/Azure/azure-rest-api-specs/commit/9996ffa6a62e665a11e5acb40beee696ab46c5b5). Recorded TypeSpec declaration view, no-emit, source suppressions retained; Swagger AutoRest `3.8.0`, explicit core `3.10.9`, validator `2.2.4`, rulesets `2.2.6`, README suppressions off. Swagger source links are navigation references, not npm build identity. The rule was explicitly enabled for a development run, not default-enabled in the assessed shared public ARM ruleset; implementation merge does not establish package availability or enablement approval.
- **Evidence:** [Detailed cases and pinned dual source links](cases.md) remain unchanged. This revision reuses the previous bounded validity assessment and derives source-owner/file counts from the published case rows and pinned specs tree; no linter investigation, corpus, or controls were rerun. Raw receipts/control invocations and the compiler package version are not published in the existing evidence.
