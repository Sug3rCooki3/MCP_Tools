# Sprint 9 - CLI Export Utility

## Header

Goal: define the CLI export-utility specification so the project includes a clear, implementable, review-ready way to concatenate relevant source and test files into a single output once implementation exists.

## Spec Sections

- Required Specification Areas: CLI Export Utility
- CLI Export Requirement
- Security: Repository Accuracy, No False Authority
- Testing Strategy: Artifact Accuracy, Consistency Review
- Testing Requirements
- Expected Deliverables

## Prerequisite

Sprint 0 and Sprint 8 planning artifacts exist and are QA-reviewed

## Expected Test Count

0 existing + 0 new = 0 total

## Available Assets

| Asset | Verified details | How this sprint uses it |
| --- | --- | --- |
| docs/AI_letter/letter.md | Current planning brief defines the CLI export utility and its output requirements | Supplies the utility requirements |
| README.md | Repository README already describes the repo as documentation-first rather than implemented application code | Keeps the utility scoped as a future implementation artifact |
| docs/_specs/finance-chatbot-mvp/sprints/sprint-8-testing-strategy-and-quality-assurance.md | Testing sprint defines quality and verification expectations | Provides QA context for the export utility |
| docs/_specs/documentation-foundation/sprints/ | Existing documentation-foundation sprint artifacts define the repository's documentation QA posture | Supplies the review standard for artifact accuracy and consistency |
| repository root structure | Repository currently contains documentation-first planning artifacts rather than implemented CLI scripts, export tooling, or source files to concatenate | Constrains the sprint so it does not imply an export command already exists |

## Tasks

### 1. Define the Utility Scope

Document what the export utility is responsible for.

Required outcomes:

- define which future source files should be included once application code exists
- define which future test files should be included once test files exist
- define which irrelevant, generated, or dependency-managed files should be excluded by default
- define the intended audience for the exported output, including both human review and AI review
- define the boundary between relevant implementation files and files that are only supporting project metadata

Verify:

- utility scope is explicit without depending on a current application scaffold

### 2. Define Output Format Requirements

Capture how the exported output should be structured.

Required outcomes:

- define how file boundaries should be marked in the concatenated output
- define how relative paths should be preserved in the output
- define the intended ordering strategy for exported files
- define whether the utility should emit one concatenated file, stdout output, or both
- define readability expectations so a reviewer can understand where one file ends and the next begins

Verify:

- output requirements are concrete enough to guide later implementation

### 3. Define Invocation and Documentation Expectations

Describe how the utility should be exposed to developers.

Required outcomes:

- define how the command should be easy to run for a developer once scripts or tooling exist
- define where usage and examples should be documented in the repository
- define assumptions about execution environment, working directory, and output location
- define whether the interface should be a package script, standalone CLI, or both
- keep the command surface simple and review-oriented

Verify:

- invocation guidance stays implementation-ready without inventing current scripts

### 4. Make the QA Posture Explicit

Document the documentation QA rules that this export-utility sprint must follow.

Required outcomes:

- require repository-grounded statements instead of invented CLI implementation claims
- require terminology consistency with the planning brief, Sprint 0 through Sprint 8, and the documentation-foundation sprint set
- require clear distinction between current repository facts and future export-utility implementation intent
- require the sprint to describe planned export behavior without falsely implying completed scripts, commands, file concatenation logic, review outputs, or source-tree coverage rules already exist

Verify:

- the sprint can be reviewed against explicit artifact-accuracy and consistency rules

### 5. Define Export Utility Test Expectations

Prepare testing expectations for the utility.

Required outcomes:

- define positive, negative, and edge cases for file selection and output formatting
- define checks for excluded files, preserved paths, and missing or empty input sets
- define checks for output readability, file ordering, and file-boundary markers
- define QA expectations for utility usage documentation and examples
- define how to validate that the utility does not accidentally include generated or irrelevant files

Verify:

- test expectations cover both correctness and review usability

## Completion Checklist

- [ ] utility scope is documented
- [ ] output format requirements are documented
- [ ] invocation and documentation expectations are documented
- [ ] explicit repository-accuracy and consistency rules are documented
- [ ] export-utility test expectations are documented
- [ ] export-utility scope is clear enough for later implementation decisions
- [ ] sprint remains aligned with testing and deliverable requirements

## QA Deviations

Verification is documentation-only in this sprint because the repository does not currently contain runnable project scripts or implementation code.