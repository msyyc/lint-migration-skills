# `{{TYPESPEC_RULE}}` migration case evidence

[Report](migration.md) | [Definitions](glossary.md)

**Inputs and execution:** {{PINNED_CANDIDATE_SPEC_REVISIONS_SELECTION_RUN_REUSE_AND_UNASSESSED_LIMITS}}.

**Grouping key and version policy:** {{RULE_APPROPRIATE_NORMALIZED_CASE_IDENTITY_OR_HISTORICAL_COARSE_KEY}}.

**Matching test and status:** {{ACTUAL_VIOLATION_EQUIVALENCE_EVIDENCE_OR_NOT_ESTABLISHED}}.

**Validity test:** {{APPLICABLE_REQUIREMENT_AND_AUTHORITY_OR_UNRESOLVED}}.

Each row represents one declared group, not one emitted diagnostic. Include
operation/path/property and relevant version where known. Link both pinned
sources where counterparts exist; otherwise state the searched scope and absence
evidence. Record validity independently of primary cause. Repeat case rows and
cause subheadings as needed; retain explicit zero-case sections when linked.

## Grouped validity ledger

Use one row per distinct declared key. A valid group has at least one confirmed
actual violation; a shared key alone does not establish either side's validity.
Keep this ledger separate from the cause sections below. Existing evidence can
remain unchanged when a summary revision links its bounded validity assessment.

| Group key | Swagger validity | TypeSpec validity | Counted valid on each side | Actual path/version and pinned witnesses | Matching / exclusions |
| --- | --- | --- | --- | --- | --- |
| {{GROUP_KEY}} | {{VALID_FALSE_POSITIVE_UNRESOLVED_OR_ABSENT}} | {{VALID_FALSE_POSITIVE_UNRESOLVED_OR_ABSENT}} | {{PER_SIDE_ZERO_OR_ONE_AND_REASON}} | {{ACTUAL_VIOLATION_OR_INVALIDITY_DUAL_SOURCE_LINKS}} | {{EQUIVALENT_DIFFERENT_OR_UNRESOLVED_AND_NON_ADDITIVE_TAGS}} |

## Shared cases

**{{SHARED_KEYS}} cases.**

| Case ID / service / target | Behavior / path / versions | Swagger source / raw count | TypeSpec source / raw count | Equivalence and validity |
| --- | --- | --- | --- | --- |
| {{CASE_ID}} | {{BEHAVIOR_PATH_AND_COMPARED_VERSIONS}} | {{PINNED_SWAGGER_SOURCE_AND_RAW_COUNT}} | {{PINNED_TYPESPEC_SOURCE_AND_RAW_COUNT}} | {{VERIFIED_SAME_VALID_VIOLATION_OR_COARSE_OBSERVATION_LIMIT}} |

## Swagger-only false positives

**{{SWAGGER_FP}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{WHY_INVALID_PRIMARY_CAUSE_AND_ACTION_OR_NONE}} |

## Swagger-only spec authoring

**{{SWAGGER_AUTHORING}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALID_FALSE_POSITIVE_OR_UNRESOLVED_AUTHORING_MECHANISM_TRACKING_AND_ACTION}} |

## Swagger-only rule issues

**{{SWAGGER_RULE_ISSUES}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_MISSED_FINDING_RULE_OR_RESOLVER_DEFECT_TRACKING_AND_ACTION}} |

## Swagger-only platform policy gaps

**{{SWAGGER_PLATFORM}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_PLATFORM_OR_POLICY_LIMIT_TRACKING_AND_ACTION}} |

## Swagger-only valid findings

**{{SWAGGER_VALID_OR_INTENTIONAL}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Valid violation or intentional difference / action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_AUTHORITY_OR_INTENTIONAL_DIFFERENCE_AND_ACTION_OR_NONE}} |

## TypeSpec-only rule issues

**{{TYPESPEC_RULE_ISSUES}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_RULE_OR_RESOLVER_DEFECT_TRACKING_AND_ACTION}} |

## TypeSpec-only platform policy gaps

**{{TYPESPEC_PLATFORM}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_PLATFORM_OR_POLICY_LIMIT_TRACKING_AND_ACTION}} |

## TypeSpec-only spec authoring

**{{TYPESPEC_AUTHORING}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Validity / cause / tracking and action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALID_FALSE_POSITIVE_OR_UNRESOLVED_AUTHORING_MECHANISM_TRACKING_AND_ACTION}} |

## TypeSpec-only valid findings

**{{TYPESPEC_VALID_OR_INTENTIONAL}} cases.**

| Case ID / target / versions | Raw count | Pinned Swagger and TypeSpec evidence | Valid violation or intentional difference / action |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{DUAL_SOURCE_LINKS_OR_DOCUMENTED_ABSENCE}} | {{VALIDITY_AUTHORITY_OR_INTENTIONAL_DIFFERENCE_AND_ACTION_OR_NONE}} |

## Swagger-only needs investigation

**{{SWAGGER_UNRESOLVED}} cases.**

| Case ID / target / versions | Raw count | Known evidence and missing assessment | Metric treatment / required next step |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{KNOWN_FACTS_AND_UNRESOLVED_VALIDITY_MATCHING_OR_SCOPE}} | {{INCLUDED_EXCLUDED_OR_PERCENTAGE_WITHHELD_AND_ACTION}} |

## TypeSpec-only needs investigation

**{{TYPESPEC_UNRESOLVED}} cases.**

| Case ID / target / versions | Raw count | Known evidence and missing assessment | Metric treatment / required next step |
| --- | ---: | --- | --- |
| {{CASE_ID_TARGET_AND_VERSIONS}} | {{RAW_COUNT}} | {{KNOWN_FACTS_AND_UNRESOLVED_VALIDITY_MATCHING_OR_SCOPE}} | {{INCLUDED_EXCLUDED_OR_PERCENTAGE_WITHHELD_AND_ACTION}} |

## Reconciliation

- **Raw output to groups:** {{RECEIPT_OR_CASE_MULTIPLICITY_MAPPING_AND_SECONDARY_ROOT_ATTRIBUTION}}.
- **All Swagger groups:** {{SHARED_PLUS_SWAGGER_ONLY}}.
- **All TypeSpec groups:** {{SHARED_PLUS_TYPESPEC_ONLY}}.
- **Grouped validity:** {{INDEPENDENT_PER_SIDE_VALID_FALSE_POSITIVE_UNRESOLVED_COUNTS_AND_GROUPED_EXCLUSIONS}}.
- **Valid subsets:** {{CONFIRMED_VALID_SUBTOTALS_AND_PRECISE_MISSING_EVIDENCE_FOR_ANY_INCOMPLETE_TOTAL}}.
- **Difference:** {{COMPLETE_VALID_SWAGGER_MINUS_COMPLETE_VALID_TYPESPEC_OR_NA_IF_EITHER_TOTAL_UNKNOWN}}.
- **Percentage provenance:** {{METRIC_FRACTION_SCOPE_VALIDITY_MATCHING_AND_PROPOSED_OR_APPROVED_POLICY_OR_PRECISE_REASON_NA}}.
- **Other groups:** {{FALSE_POSITIVE_SHARED_INVALID_UNRESOLVED_AND_NONCOMPARABLE_TREATMENT}}.
- **Primary dispositions:** {{MUTUALLY_EXCLUSIVE_TOTALS_FOR_ONE_SIDED_GROUPS}}.
- **Overlapping tags:** {{NON_ADDITIVE_VERSION_AND_SCOPE_LIMITS}}.
- **Many-to-one member evidence:** {{PER_ORIGINAL_RULE_EVIDENCE_AND_DEDUPLICATION_OR_NOT_APPLICABLE}}.

## Behavior and control evidence

{{PINNED_SOURCE_TEST_LINKS_AND_RECORDED_VIOLATING_COMPLIANT_CONTROLS_OR_EXPLICIT_MISSING_EVIDENCE}}.
