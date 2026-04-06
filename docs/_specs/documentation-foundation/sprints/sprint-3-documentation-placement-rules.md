# Sprint 3 - Documentation Placement Rules

## Header

Goal: define durable placement and naming rules for repository documentation so future artifacts can be added without creating confusion, duplication, or misleading repository structure.

## Spec Sections

- Problem Statement
- Design Goals 2, 3, 4, 5, 7
- Architecture: Documentation Layers, Documentation Placement Rules, Primary Artifacts
- Security: Repository Accuracy, No False Authority
- Testing Strategy: Artifact Accuracy, Consistency Review

## Prerequisite

Sprint 1 planning artifact exists and is QA-reviewed

## Expected Test Count

0 existing + 0 new = 0 total

## Available Assets

| Asset | Verified details | How this sprint uses it |
| --- | --- | --- |
| docs/_specs/documentation-foundation/sprints/ | Existing folder contains sprint artifacts for the documentation-foundation track | Provides the first concrete location to formalize placement rules against |
| docs/AI_letter/letter.md | Existing planning document lives outside docs/_specs/ | Demonstrates the need to distinguish planning prompts from durable documentation |
| repository root structure | Repository currently has a minimal root-level structure centered on docs/ | Keeps the placement rules proportionate to the actual repository state |

## Tasks

### 1. Define Placement Rules by Artifact Type

Describe where each documentation artifact belongs.

Required outcomes:

- define where repository landing documents belong
- define where specification artifacts should belong once they are created
- define where sprint artifacts belong
- define how future implementation notes should be separated from durable documentation

Verify:

- each current artifact can be classified without ambiguity

### 2. Define Naming Rules

Create naming rules that make documentation predictable.

Required outcomes:

- define directory naming expectations
- define file naming expectations for specification files once they are created
- define file naming expectations for sprint files
- keep names readable, ordered, and stable over time

Verify:

- naming rules work for the current sprint files without exception

### 3. Prevent Redundant or Conflicting Documents

Specify how duplicate guidance should be avoided.

Required outcomes:

- define what kinds of content belong only in one primary location
- require links instead of duplicate explanations where appropriate
- require updates to the designated source-of-truth artifact once that artifact is established, and prevent downstream documents from becoming the de facto owner of duplicated guidance

Verify:

- rules reduce the chance of contradictory documentation states

### 4. Prepare for Future Growth

Ensure the rules support a larger repository without forcing premature complexity now.

Required outcomes:

- support later addition of implementation docs and QA docs
- keep the current repository structure simple
- avoid introducing placeholder folders without a defined purpose

Verify:

- placement rules are usable now and extensible later

## Completion Checklist

- [ ] placement rules are defined by artifact type
- [ ] naming rules are documented
- [ ] anti-duplication rules are documented
- [ ] rules support current and future repository growth

## QA Deviations

Verification is documentation-only in this sprint because the repository does not currently contain runnable project scripts or automated documentation checks.