# Sprint 4 - Documentation QA Rules

## Header

Goal: define a durable QA standard for repository documentation so future documentation changes can be checked for factual accuracy, consistency, and appropriate scope before they are treated as trustworthy.

## Spec Sections

- Problem Statement
- Design Goals 1, 3, 4, 6, 7
- Security: Repository Accuracy, No False Authority
- Testing Strategy: Command Accuracy, Artifact Accuracy, Consistency Review
- Architecture: Primary Artifacts, Documentation Placement Rules

## Prerequisite

Sprint 1 planning artifact exists and is QA-reviewed

## Expected Test Count

0 existing + 0 new = 0 total

## Available Assets

| Asset | Verified details | How this sprint uses it |
| --- | --- | --- |
| docs/_specs/documentation-foundation/sprints/ | Existing sprint artifacts provide real documentation examples to QA against | Supplies concrete material for defining review checks |
| docs/AI_letter/letter.md | Existing planning document has already required multiple QA passes for clarity and consistency | Demonstrates why documentation QA rules are needed |
| repository root structure | Repository remains small and documentation-heavy at this stage | Allows the QA rules to focus on artifact correctness rather than implementation behavior |

## Tasks

### 1. Define Accuracy Checks

Specify how documentation claims should be validated against the repository.

Required outcomes:

- require checking file and folder references against the actual repository
- require checking command references against actual scripts or execution patterns
- require identifying assumptions as assumptions rather than facts

Verify:

- checks are concrete enough to run during a manual QA pass

### 2. Define Consistency Checks

Document how cross-artifact consistency should be reviewed.

Required outcomes:

- require terminology consistency across sprint files, the README once it is created, and any specification artifacts once they are created
- require cross-checking linked artifacts and referenced paths
- require review of stated workflow ordering for contradictions

Verify:

- consistency checks can be applied across current sprint artifacts

### 3. Define Scope and Authority Limits

Prevent documentation from overstating what the repository currently contains or guarantees.

Required outcomes:

- prohibit invented repository structure
- prohibit invented commands, tests, or implementation claims
- require clear wording when a document is aspirational or planning-oriented rather than descriptive of current reality

Verify:

- authority limits are explicit and enforceable

### 4. Define a Repeatable Documentation QA Process

Turn the review rules into a practical sequence that can be followed on future changes.

Required outcomes:

- define a lightweight documentation QA checklist
- define when QA should happen in the specification -> sprint -> implementation -> QA flow
- keep the process strict enough to prevent drift without becoming burdensome

Verify:

- the QA process can be followed without additional interpretation

## Completion Checklist

- [ ] accuracy checks are documented
- [ ] consistency checks are documented
- [ ] authority limits are documented
- [ ] repeatable documentation QA process is documented

## QA Deviations

Verification is documentation-only in this sprint because the repository does not currently contain runnable project scripts or automated documentation checks.