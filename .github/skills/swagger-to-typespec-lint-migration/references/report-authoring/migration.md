# Migration report: `{{TYPESPEC_RULE}}`

## Scope

*If any terminology in this report is unfamiliar, refer to the [shared glossary](GUIDANCE.md#terminology) for definitions.*

- **Swagger rules:** [{{ORIGINAL_RULE_NAMES_AND_CODES}}]({{PINNED_SWAGGER_SOURCE_URL}}).
- **TypeSpec rule:** [{{TYPESPEC_RULE}}]({{PINNED_TYPESPEC_SOURCE_URL}}).
- **Implementation:** [{{IMPLEMENTATION_OWNER_REPO_NUMBER}}]({{IMPLEMENTATION_PR_URL}})
- **Activation / enablement:** {{ENABLEMENT_PR_LINK_OR_EMPTY}}

## Coverage

| Swagger valid grouped findings | TypeSpec valid grouped findings | Percentage | TypeSpec impacted projects | TypeSpec spec files |
| ---: | ---: | ---: | ---: | ---: |
| {{SWAGGER_VALID_TOTAL_OR_NA}} | {{TYPESPEC_VALID_TOTAL_OR_NA}} | {{PERCENTAGE_OR_NA}} | {{IMPACTED_TYPESPEC_PROJECTS_OR_NA}} | {{ASSESSED_TYPESPEC_INPUT_FILES_OR_NA}} |

## Why diagnostic counts differ

Supporting observations use {{GROUPING_KEY}}, before validity filtering; they are
not the valid Coverage totals. Partial subtotals and functional cause categories
can overlap; do not sum the first five rows.

| Comparison | Swagger | TypeSpec | Explanation |
| --- | ---: | ---: | --- |
| Equivalent cases | {{SWAGGER_EQUIVALENT_VALID_GROUPS_OR_NA}} | {{TYPESPEC_EQUIVALENT_VALID_GROUPS_OR_NA}} | {{VERIFIED_MATCHING_BASIS_OR_MISSING_EVIDENCE_AND_SHARED_KEY_LIMIT}}. |
| Swagger False positives | {{SWAGGER_FP_TOTAL_OR_LABELED_SUBTOTAL_OR_NA}} | 0 | {{LINKED_CONFIRMED_FALSE_POSITIVES_AND_UNADJUDICATED_SCOPE}}. |
| TypeSpec False Positives | 0 | {{TYPESPEC_FP_TOTAL_OR_LABELED_SUBTOTAL_OR_NA}} | {{LINKED_CONFIRMED_FALSE_POSITIVES_AND_UNADJUDICATED_SCOPE}}. |
| Functional issues | {{SWAGGER_FUNCTIONAL_GROUPS_OR_NA}} | {{TYPESPEC_FUNCTIONAL_GROUPS_OR_NA}} | {{LINKED_RULE_PLATFORM_AUTHORING_CAUSES_TRACKING_AND_OVERLAPS_NOT_VALIDITY_TOTALS}}. |
| TypeSpec Improvements | 0 | {{TYPESPEC_IMPROVEMENT_TOTAL_OR_LABELED_SUBTOTAL_OR_NA}} | {{LINKED_CONFIRMED_ADDITIONAL_COVERAGE_SCOPE_AND_LIMITS}}. |
| Grouped cases (all observations) | {{ALL_SWAGGER_GROUPS}} | {{ALL_TYPESPEC_GROUPS}} | {{SUBSTANTIVE_PER_LINTER_GROUPING_EXPLANATION}}; {{SHARED_PLUS_SWAGGER_ONLY_EQUATION}}; {{SHARED_PLUS_TYPESPEC_ONLY_EQUATION}}. |
| Raw diagnostics | {{RAW_SWAGGER_DIAGNOSTICS}} | {{RAW_TYPESPEC_DIAGNOSTICS}} | {{PER_LINTER_OCCURRENCE_MULTIPLICITY_ATTRIBUTION_AND_DEDUPLICATION_POLICY}}. |

Matching grouped totals do not imply individual diagnostics pair, and shared keys
do not establish operation-level, path-level, or API-version-level parity.

## One-sided cases

Grouping by {{GROUPING_KEY}} produces **{{SWAGGER_ONLY_GROUPS}} Swagger-only** and
**{{TYPESPEC_ONLY_GROUPS}} TypeSpec-only** observed cases alongside
**{{SHARED_KEYS}}** shared keys. These dispositions are not validity totals.

| Disposition | Swagger-only | TypeSpec-only |
| --- | ---: | ---: |
| **Swagger false positive** | **[{{SWAGGER_FP}}]({{CASE_EVIDENCE_FILE}}#swagger-only-false-positives)** | 0 |
| &nbsp;&nbsp;↳ {{SWAGGER_FP_MECHANISM_EXAMPLES_REPEAT_PER_CAUSE}} | [{{SWAGGER_FP_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-false-positives) | 0 |
| **TypeSpec rule / resolver issue** | **[{{SWAGGER_RULE_ISSUES}}]({{CASE_EVIDENCE_FILE}}#swagger-only-rule-issues)** | **[{{TYPESPEC_RULE_ISSUES}}]({{CASE_EVIDENCE_FILE}}#typespec-only-rule-issues)** |
| &nbsp;&nbsp;↳ {{RULE_ISSUE_MECHANISM_AND_NEXT_ACTION}} ([{{RULE_ISSUE_OWNER_REPO_NUMBER}}]({{RULE_ISSUE_URL}})) | [{{SWAGGER_RULE_ISSUE_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-rule-issues) | [{{TYPESPEC_RULE_ISSUE_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-rule-issues) |
| **TypeSpec platform / policy gap** | **[{{SWAGGER_PLATFORM}}]({{CASE_EVIDENCE_FILE}}#swagger-only-platform-policy-gaps)** | **[{{TYPESPEC_PLATFORM}}]({{CASE_EVIDENCE_FILE}}#typespec-only-platform-policy-gaps)** |
| &nbsp;&nbsp;↳ {{PLATFORM_POLICY_MECHANISM_AND_NEXT_ACTION}} ([{{PLATFORM_ISSUE_OWNER_REPO_NUMBER}}]({{PLATFORM_ISSUE_URL}})) | [{{SWAGGER_PLATFORM_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-platform-policy-gaps) | [{{TYPESPEC_PLATFORM_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-platform-policy-gaps) |
| **TypeSpec spec authoring** | **[{{SWAGGER_AUTHORING}}]({{CASE_EVIDENCE_FILE}}#swagger-only-spec-authoring)** | **[{{TYPESPEC_AUTHORING}}]({{CASE_EVIDENCE_FILE}}#typespec-only-spec-authoring)** |
| &nbsp;&nbsp;↳ {{AUTHORING_MECHANISM_EXAMPLES_AND_NEXT_ACTION}} ([{{AUTHORING_ISSUE_OWNER_REPO_NUMBER}}]({{AUTHORING_ISSUE_URL}})) | [{{SWAGGER_AUTHORING_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-spec-authoring) | [{{TYPESPEC_AUTHORING_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-spec-authoring) |
| **Valid finding or intentional difference** | **[{{SWAGGER_VALID_OR_INTENTIONAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-valid-findings)** | **[{{TYPESPEC_VALID_OR_INTENTIONAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-valid-findings)** |
| &nbsp;&nbsp;↳ {{VALID_OR_INTENTIONAL_SUBCATEGORY_EXAMPLES_AND_DISTINCTION}} | [{{SWAGGER_VALID_OR_INTENTIONAL_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-valid-findings) | [{{TYPESPEC_VALID_OR_INTENTIONAL_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-valid-findings) |
| **Needs investigation** | **[{{SWAGGER_UNCLASSIFIED}}]({{CASE_EVIDENCE_FILE}}#swagger-only-needs-investigation)** | **[{{TYPESPEC_UNCLASSIFIED}}]({{CASE_EVIDENCE_FILE}}#typespec-only-needs-investigation)** |
| &nbsp;&nbsp;↳ {{UNCLASSIFIED_MECHANISM_AND_NEXT_ACTION}} | [{{SWAGGER_UNCLASSIFIED_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#swagger-only-needs-investigation) | [{{TYPESPEC_UNCLASSIFIED_SUBTOTAL}}]({{CASE_EVIDENCE_FILE}}#typespec-only-needs-investigation) |
| **Total (unique observed cases)** | **{{SWAGGER_ONLY_GROUPS}}** | **{{TYPESPEC_ONLY_GROUPS}}** |

*Comparison limit (overlapping, not additional cases):*
{{ORIGINAL_VERSION_SCOPE_LIMIT_COUNTS_OVERLAPS_TRACKING_AND_SUPPORTED_QUALIFICATION}}.

## Function-level coverage

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| {{ORIGINAL_RULE_LINK_AND_BEHAVIOR_REPEAT_PER_MEMBER_OR_CHECK}} | **{{COVERED_PARTIAL_DIFFERENT_NOT_COVERED_UNASSESSED}}** — {{SOURCE_TEST_CASE_EVIDENCE_AND_REMAINING_LIMIT}}. |

## Notes

- **Count basis:** {{GROUP_KEY_REQUIREMENT_VERSION_SCOPE_VALIDITY_EXCLUSIONS_KNOWN_SUBTOTALS_AND_REASON_ANY_TOTAL_IS_NA}}.
- **TypeSpec impact and files:** {{IMPACTED_PROJECT_COUNT_MAPPING_AND_ASSESSED_PROJECT_DENOMINATOR}}; {{UNIQUE_ASSESSED_INPUT_FILE_COUNT_AND_OPTIONAL_DISTINCT_DIAGNOSTIC_SOURCE_FILE_SUBSET_WITH_EVIDENCE}}.
- **Percentage:** {{NAMED_APPROVED_OR_PROPOSED_METRIC_FRACTION_SCOPE_MATCHING_PROVENANCE_OR_PRECISE_REASON_NA}}.
- **Difference:** Swagger minus TypeSpec, using the same complete valid grouped totals as Coverage; {{SIGNED_EQUATION_OR_REASON_NA_NOT_A_DIFFERENCE_OF_PARTIAL_SUBTOTALS}}.
- **Raw difference:** {{RAW_SWAGGER_MINUS_RAW_TYPESPEC_EQUATION_NOT_A_VALID_GROUPED_DIFFERENCE}}.
- **Population scope:** {{SHARED_PINNED_POPULATION_LINK_OR_CONCISE_SELECTION_AND_UNASSESSED_BOUNDARIES}}.
- **Revisions and run policy:** Candidate [{{CANDIDATE_COMMIT}}]({{CANDIDATE_COMMIT_URL}}); specs [{{SPEC_COMMIT}}]({{SPEC_COMMIT_URL}}); {{MATERIAL_VERSION_SUPPRESSION_AND_RELEASE_ENABLEMENT_LIMITS}}.
- **Evidence:** [Detailed cases]({{CASE_EVIDENCE_FILE}}); {{PINNED_ORIGINAL_REPORT_AND_RECORDED_EVIDENCE_LINKS_AND_LIMITS}}.
