<!--
  ============================================================================
  SYNC IMPACT REPORT
  ============================================================================
  Version change: 1.0.0 → 1.1.0 (Amendment: Localization/Documentation Language)
  
  Modified principles: N/A (no existing principles modified)
  
  Added sections:
    - New Principle V: Localization & Documentation Language
  
  Removed sections: N/A (no principles removed)
  
  Templates requiring updates:
    ⚠️ spec-template.md - Status reference to zh-TW requirement pending
    ⚠️ plan-template.md - Scope documentation may need zh-TW section emphasis
    ✅ tasks-template.md - No changes needed
  
  Follow-up TODOs:
    - Review spec-template.md for zh-TW guidance in user stories
    - Confirm all agents output zh-TW when generating specs/plans
  ============================================================================
-->

# JP Language Project Constitution

## Core Principles

### I. Code Quality Excellence

All code MUST adhere to the following non-negotiable standards:

- **Clean Code**: Code MUST be self-documenting with meaningful names for variables, functions, and types
- **Single Responsibility**: Each module, class, and function MUST have one clear purpose
- **DRY Principle**: Duplication MUST be eliminated through abstraction; shared logic belongs in reusable modules
- **Type Safety**: Static typing MUST be used where available; dynamic types require explicit documentation and validation
- **Error Handling**: All error paths MUST be explicitly handled; no silent failures allowed
- **Code Review**: All changes MUST pass peer review before merge; reviewers MUST verify principle compliance

**Rationale**: High code quality reduces maintenance burden, improves onboarding speed, and prevents defect accumulation that compounds over time.

### II. Testing Standards

Testing is MANDATORY and follows strict discipline:

- **Test-First Development**: Tests MUST be written before implementation; Red-Green-Refactor cycle strictly enforced
- **Coverage Requirements**: New code MUST achieve minimum 80% line coverage; critical paths MUST have 100% branch coverage
- **Test Pyramid**: Unit tests form the base (fast, isolated); integration tests verify component interactions; E2E tests validate user journeys
- **Contract Testing**: API contracts MUST have dedicated contract tests; breaking changes require migration plan
- **Test Independence**: Each test MUST be independently runnable; no test ordering dependencies allowed
- **Continuous Integration**: All tests MUST pass before merge; flaky tests MUST be fixed or quarantined immediately

**Rationale**: Comprehensive testing enables confident refactoring, catches regressions early, and serves as living documentation of system behavior.

### III. User Experience Consistency

User-facing functionality MUST maintain consistent, predictable behavior:

- **Interface Contracts**: Public APIs and UI patterns MUST be stable; breaking changes require deprecation cycle
- **Error Messages**: All user-facing errors MUST be actionable with clear guidance on resolution
- **Feedback Loops**: Operations MUST provide progress indication; long operations MUST be interruptible
- **Accessibility**: UI components MUST meet WCAG 2.1 AA standards where applicable
- **Documentation**: User-facing features MUST have corresponding documentation updated atomically with code changes
- **Backward Compatibility**: Existing workflows MUST continue working; new features extend rather than replace

**Rationale**: Consistent UX builds user trust, reduces support burden, and enables users to build reliable workflows on top of the system.

### IV. Performance Requirements

Performance is a feature, not an afterthought:

- **Baseline Metrics**: Performance targets MUST be defined before implementation; targets documented in spec
- **Measurement**: Performance MUST be measured, not assumed; benchmarks required for critical paths
- **Resource Efficiency**: Memory and CPU usage MUST be profiled for resource-intensive operations
- **Scalability**: Design MUST consider 10x growth; bottlenecks documented and tracked
- **Latency Budgets**: User-facing operations MUST complete within defined latency budgets (default: p95 < 200ms for interactive, p95 < 2s for batch)
- **Regression Prevention**: Performance benchmarks MUST be part of CI; regressions block merge

**Rationale**: Performance directly impacts user experience and operational costs; early attention prevents expensive rewrites.

### V. Localization & Documentation Language

All specifications, plans, and user-facing documentation MUST be written in Traditional Chinese (zh-TW):

- **Specifications**: Feature specifications (`spec.md`) MUST be authored in Traditional Chinese
- **Plans**: Implementation plans (`plan.md`, research, data models) MUST be authored in Traditional Chinese
- **User Documentation**: All user-facing documentation, help text, and guides MUST be in Traditional Chinese
- **API Documentation**: Public API documentation MUST be in Traditional Chinese; code comments in Traditional Chinese
- **Error Messages**: User-visible error messages and logs MUST be in Traditional Chinese
- **Internal Documentation**: Code comments and internal documentation MUST be in Traditional Chinese for consistency
- **Exception**: Technical specifications for external systems, standards, or third-party integrations may use English if unavailable in Chinese

**Rationale**: Traditional Chinese documentation ensures accessibility for the primary user and development community; consistency improves comprehension and reduces translation errors.

## Quality Gates

All changes MUST pass these gates before merge:

| Gate | Requirement | Enforcement |
|------|-------------|-------------|
| Lint | Zero warnings | CI automated |
| Type Check | Zero errors | CI automated |
| Unit Tests | 100% pass, ≥80% coverage | CI automated |
| Integration Tests | 100% pass | CI automated |
| Performance | No regression >5% | CI automated |
| Code Review | Approved by 1+ reviewer | PR required |
| Documentation | Updated if user-facing | Review checklist |
| Language | Specifications in zh-TW | PR checklist |

## Development Workflow

All feature development follows this workflow:

1. **Specification**: Define user stories and acceptance criteria (`/speckit.specify`)
2. **Planning**: Create implementation plan with constitution compliance check (`/speckit.plan`)
3. **Task Breakdown**: Generate granular tasks from plan (`/speckit.tasks`)
4. **Implementation**: Execute tasks following test-first discipline (`/speckit.implement`)
5. **Review**: Verify all quality gates pass; check principle compliance
6. **Merge**: Squash-merge to main with conventional commit message

**Branch Strategy**: Feature branches MUST be short-lived (<1 week); long-running branches require explicit justification.

## Governance

This constitution supersedes all other development practices for this project:

- **Supremacy**: When conflicts arise, constitution principles take precedence
- **Compliance Verification**: All PRs and code reviews MUST verify compliance with these principles
- **Amendment Process**: Changes require documented rationale, impact assessment, and explicit approval
- **Version Control**: Constitution follows semantic versioning (MAJOR.MINOR.PATCH)
  - MAJOR: Principle removal or incompatible redefinition
  - MINOR: New principle or significant expansion
  - PATCH: Clarification or wording refinement
- **Review Cadence**: Constitution reviewed quarterly for relevance and effectiveness

**Version**: 1.1.0 | **Ratified**: 2025-11-27 | **Last Amended**: 2025-11-27
