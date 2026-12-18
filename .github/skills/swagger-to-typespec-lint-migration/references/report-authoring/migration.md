# Migration report: `{{TYPESPEC_RULE}}`

## Scope

- **Swagger rules:** [{{ORIGINAL_RULE_NAMES_AND_CODES}}]({{PINNED_SWAGGER_SOURCE_URL}}).
- **TypeSpec rule:** [{{TYPESPEC_RULE}}]({{PINNED_TYPESPEC_SOURCE_URL}}).
- **Implementation:** [{{IMPLEMENTATION_OWNER_REPO_NUMBER}}]({{IMPLEMENTATION_PR_URL}}) — {{IMPLEMENTATION_MERGE_AND_PACKAGE_STATUS}}.
- **Activation / enablement:** {{ASSESSED_RUN_RULESET_STATE}}; {{SPECS_ENABLEMENT_PR_LINK_STATUS_TARGET_AND_CHECK_DATE}}.
- **Population scope:** {{SHARED_BASELINE_LINK_OR_REPORT_SPECIFIC_SCOPE_AND_BOUNDARIES}}.

## Coverage

- **Swagger valid grouped findings:** {{SWAGGER_VALID_TOTAL_OR_NOT_ESTABLISHED_WITH_REASON}}.
- **TypeSpec valid grouped findings:** {{TYPESPEC_VALID_TOTAL_OR_NOT_ESTABLISHED_WITH_REASON}}.
- **{{NAMED_COVERAGE_METRIC}}:** {{FRACTION_PERCENT_UNIT_SCOPE_OR_NOT_ASSESSED_WITH_REASON}}.
- **Shared evidence:** {{VERIFIED_VALID_MATCHES_OR_COARSE_OBSERVATIONS_WITH_LIMIT}}; [details](cases.md#shared-cases).
- **Functional gaps / next actions:** {{SUPPORTED_GAPS_ACTIONS_AND_TRACKING_LINKS}}.

**Execution completeness:** {{ASSESSED_ELIGIBLE_PROJECTS_AND_ROOTS_FAILURES_TIMEOUTS_UNRUN_AND_OUTSIDE_SCOPE_UNASSESSED}}.
Definitions and policy status: [shared glossary](glossary.md).

### Notes: raw diagnostics retained for the report contract

These are emitted occurrences, not valid grouped findings.

| Evidence | Total |
| --- | ---: |
| Swagger | {{SWAGGER_RAW}} |
| TypeSpec | {{TYPESPEC_RAW}} |

Candidate: [{{CANDIDATE_COMMIT}}]({{CANDIDATE_COMMIT_URL}}) | Public specs main: [{{SPEC_COMMIT}}]({{SPEC_COMMIT_URL}}) | Population: {{PINNED_POPULATION_REFERENCE}}.

## Why diagnostic counts differ

**Notes — observation-level reconciliation, before validity filtering.**

| Comparison | Swagger | TypeSpec | Explanation |
|---|---:|---:|---|
| Raw diagnostics | {{SWAGGER_RAW}} | {{TYPESPEC_RAW}} | {{RAW_RECEIPTS_MULTIPLICITY_AND_SECONDARY_ROOT_ATTRIBUTION}}. |
| [Shared case keys](cases.md#shared-cases) | {{SHARED_KEYS}} | {{SHARED_KEYS}} | {{EXACT_GROUPING_KEY_AND_EQUIVALENCE_LIMIT}}. |
| [Swagger-only cases](cases.md#swagger-only-false-positives) | {{SWAGGER_ONLY}} | 0 | {{LINKED_ALL_SWAGGER_ONLY_DISPOSITIONS_AND_VALIDITY}}. |
| TypeSpec-only cases | 0 | {{TYPESPEC_ONLY}} | {{LINKED_ALL_TYPESPEC_ONLY_DISPOSITIONS_AND_VALIDITY}}. |
| Total grouped cases | {{SWAGGER_GROUPS}} | {{TYPESPEC_GROUPS}} | {{INDEPENDENT_SHARED_PLUS_ONE_SIDED_EQUATIONS}}. |
| Raw difference | | | Swagger minus TypeSpec: **{{SWAGGER_RAW}} − {{TYPESPEC_RAW}} = {{SIGNED_RAW_DIFFERENCE}}**. |

Matching grouped totals do not imply individual diagnostics pair, and shared case
keys do not establish operation-level, path-level, or API-version-level parity.

## One-sided cases

There are **{{SWAGGER_ONLY}} Swagger-only** and **{{TYPESPEC_ONLY}} TypeSpec-only**
groups under {{GROUPING_KEY}}. Validity is separate from the primary cause;
{{TYPESPEC_FALSE_POSITIVE_TOTAL_OR_NOT_ESTABLISHED_AND_WHERE_RECORDED}}.

| Disposition | Swagger-only | TypeSpec-only |
|---|---:|---:|
| **Swagger false positive** | **[{{SWAGGER_FP}}](cases.md#swagger-only-false-positives)** | 0 |
| &nbsp;&nbsp;↳ {{SWAGGER_FP_CAUSE_OR_REMOVE_ZERO_SUBROW}} | [{{SWAGGER_FP}}](cases.md#swagger-only-false-positives) | 0 |
| **TypeSpec rule / resolver issue** | **[{{SWAGGER_RULE_ISSUES}}](cases.md#swagger-only-rule-issues)** | **[{{TYPESPEC_RULE_ISSUES}}](cases.md#typespec-only-rule-issues)** |
| &nbsp;&nbsp;↳ {{RULE_ISSUE_CAUSE_OR_REMOVE_ZERO_SUBROW}} ([{{RULE_ISSUE_OWNER_REPO_NUMBER}}]({{RULE_ISSUE_URL}})) | [{{SWAGGER_RULE_ISSUES}}](cases.md#swagger-only-rule-issues) | [{{TYPESPEC_RULE_ISSUES}}](cases.md#typespec-only-rule-issues) |
| **TypeSpec platform / policy gap** | **[{{SWAGGER_PLATFORM}}](cases.md#swagger-only-platform-policy-gaps)** | **[{{TYPESPEC_PLATFORM}}](cases.md#typespec-only-platform-policy-gaps)** |
| &nbsp;&nbsp;↳ {{PLATFORM_CAUSE_OR_REMOVE_ZERO_SUBROW}} ([{{PLATFORM_ISSUE_OWNER_REPO_NUMBER}}]({{PLATFORM_ISSUE_URL}})) | [{{SWAGGER_PLATFORM}}](cases.md#swagger-only-platform-policy-gaps) | [{{TYPESPEC_PLATFORM}}](cases.md#typespec-only-platform-policy-gaps) |
| **TypeSpec spec authoring** | **[{{SWAGGER_AUTHORING}}](cases.md#swagger-only-spec-authoring)** | **[{{TYPESPEC_AUTHORING}}](cases.md#typespec-only-spec-authoring)** |
| &nbsp;&nbsp;↳ {{AUTHORING_CAUSE_OR_REMOVE_ZERO_SUBROW}} ([{{AUTHORING_ISSUE_OWNER_REPO_NUMBER}}]({{AUTHORING_ISSUE_URL}})) | [{{SWAGGER_AUTHORING}}](cases.md#swagger-only-spec-authoring) | [{{TYPESPEC_AUTHORING}}](cases.md#typespec-only-spec-authoring) |
| **Valid finding or intentional difference** | **[{{SWAGGER_VALID_OR_INTENTIONAL}}](cases.md#swagger-only-valid-findings)** | **[{{TYPESPEC_VALID_OR_INTENTIONAL}}](cases.md#typespec-only-valid-findings)** |
| &nbsp;&nbsp;↳ {{VALID_OR_INTENTIONAL_CAUSE_AND_DISTINCTION_OR_REMOVE_ZERO_SUBROW}} | [{{SWAGGER_VALID_OR_INTENTIONAL}}](cases.md#swagger-only-valid-findings) | [{{TYPESPEC_VALID_OR_INTENTIONAL}}](cases.md#typespec-only-valid-findings) |
| **Needs investigation** | **[{{SWAGGER_UNRESOLVED}}](cases.md#swagger-only-needs-investigation)** | **[{{TYPESPEC_UNRESOLVED}}](cases.md#typespec-only-needs-investigation)** |
| &nbsp;&nbsp;↳ {{UNRESOLVED_CAUSE_OR_REMOVE_ZERO_SUBROW}} | [{{SWAGGER_UNRESOLVED}}](cases.md#swagger-only-needs-investigation) | [{{TYPESPEC_UNRESOLVED}}](cases.md#typespec-only-needs-investigation) |
| **Total (unique cases)** | **{{SWAGGER_ONLY}}** | **{{TYPESPEC_ONLY}}** |

*Comparison limits:* {{NON_ADDITIVE_VERSION_ISSUE_OVERLAPS_AND_UNRESOLVED_VALIDITY_OR_NONE}}.

## Function-level coverage

| Swagger behavior | TypeSpec outcome and limit |
| --- | --- |
| {{ORIGINAL_RULE_LINK_AND_BEHAVIOR_REPEAT_PER_MEMBER_OR_CHECK}} | **{{COVERED_PARTIAL_DIFFERENT_NOT_COVERED_UNASSESSED}}** — {{SOURCE_TEST_CASE_EVIDENCE_AND_REMAINING_LIMIT}}. |

## Run settings and evidence

- **Tools / Notes:** {{PINNED_CANDIDATE_COMPILER_VALIDATOR_VERSIONS_OR_MISSING_IDENTITY_AND_SUPPRESSION_CAPTURE_POLICY}}.
- **Selection / Notes:** {{SHARED_POPULATION_LINK_OR_PINNED_SELECTION_VERSION_POLICY_EXCLUSIONS_AND_UNASSESSED_BOUNDARIES}}.
- **Evidence / Notes:** [Case evidence](cases.md); {{RECEIPTS_COMMANDS_HASHES_GROUPING_MATCHING_POLICY_CONTROLS_AND_RELEASE_READINESS_LIMITS}}. {{APPROVED_METRIC_POLICY_LINK_OR_EXPLICIT_PROPOSAL_AND_REASON_PERCENTAGE_WITHHELD}}.
