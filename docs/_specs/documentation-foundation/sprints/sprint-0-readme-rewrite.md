# Sprint 0 - README Rewrite

## Header

Goal: rewrite the repository README so it clearly explains what the project is, why it exists, who it is for, and how the repository's AI orchestration process works at a high level.

## Spec Sections

- Problem Statement
- Design Goals 1, 2, 3, 4, 7
- Architecture: Documentation Layers, Primary Artifacts, Documentation Placement Rules, Concept Model
- Security: Repository Accuracy, No False Authority
- Testing Strategy: Command Accuracy, Artifact Accuracy, Consistency Review

## Prerequisite

None

## Expected Test Count

0 existing + 0 new = 0 total

## Available Assets

| Asset | Verified details | How this sprint uses it |
| --- | --- | --- |
| docs/AI_letter/letter.md | Existing planning letter defines the current documentation and planning expectations for the repository | Supplies the current thesis, terminology, and documentation intent |
| docs/_specs/documentation-foundation/sprints/sprint-0-readme-rewrite.md | Existing sprint artifact defines the README rewrite scope | Acts as the execution contract for this sprint |
| docs/_specs/documentation-foundation/sprints/ | Existing sprint folder establishes the repository's current documentation-planning location | Anchors the workflow explanation to artifacts that actually exist |
| repository root structure | Repository currently contains docs/ and .git/ at the top level and does not yet contain application source folders or a package manifest | Constrains the README so it does not claim code, scripts, or structure that do not exist |

## Tasks

### 1. Redefine the README Information Architecture

Rewrite the README so the section order teaches the repository intentionally.

Required sections:

- project thesis or purpose
- what this repository is and why it exists
- who the repository is for
- what the example product is versus what the deeper method is
- high-level workflow summary
- development and quality commands
- repository structure

Key implementation details:

- The README must read like a serious engineering and teaching artifact.
- Avoid hype language and avoid implying that code quality no longer matters.
- Keep the README accessible to first-time readers without flattening the project's seriousness.
- Preserve any currently accurate setup, quality-command, and repository structure details unless a verified correction is required.

Verify:

- manual review that all README sections and repository references match the current repo state

### 2. Clarify the Project Thesis and Audience

Update the README so it explicitly frames the repository as a teaching example for AI orchestration and spec-driven delivery.

Required outcomes:

- distinguish the current repository's documentation-planning purpose from any future example product or implementation work
- identify students and serious learners as the primary audience
- explain that the repository teaches bounded, verifiable AI-assisted work

Verify:

- manual review that the README thesis and audience statements are repository-grounded

### 3. Add a Concise Workflow Explanation

Document the repository lifecycle clearly enough that a newcomer understands the sequence without reading every planning file first.

Required outcomes:

- explain spec -> sprint -> implementation -> QA
- tie the workflow to the sprint artifacts currently present under docs/_specs/ and explain how future specification artifacts will fit into that lifecycle once they are created
- keep the explanation high-level; detailed teaching docs belong in later sprints
- prepare the README structure so later durable docs can be linked cleanly without another full landing-page rewrite

Verify:

- manual review that the workflow explanation matches the artifacts currently present under docs/_specs/

### 4. Align Setup and Verification Guidance With Reality

Ensure every setup or verification instruction in the README matches the current repository state and does not invent commands, scripts, or execution paths.

Required guidance to verify against the repo:

- do not document npm install unless a package manifest is added
- do not document npm run dev unless a development script exists
- do not document npm run typecheck unless a typecheck script exists
- do not document npm run lint unless a lint script exists
- do not document npm run test unless a test script exists
- do not document npm run build unless a build script exists
- prefer repository-accurate setup guidance over placeholder commands

Verify:

- manual review that every documented command or instruction is supported by the repository as it exists today

## Completion Checklist

- [ ] README has a clear, intentional information architecture
- [ ] README explains what the project is and why it exists
- [ ] README distinguishes the current documentation-planning scope from any future product implementation scope
- [ ] README identifies the intended audience
- [ ] README explains the high-level process accurately
- [ ] README commands, setup guidance, and repository references are correct
- [ ] manual QA confirms the README makes no unsupported repository claims

## QA Deviations

Command verification is documentation-only in this sprint because the repository does not currently contain a package manifest or runnable npm scripts.