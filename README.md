# MCP_Tools

## Project Thesis

This repository is a planning and documentation workspace for an AI-assisted software project. Its purpose is to define a disciplined, spec-driven way to design, scope, and review a future finance-focused chatbot system before implementation begins.

The repository now includes the Sprint 0 scaffold, the Sprint 1 authentication and authorization baseline, and the Sprint 2 protected chat interface. It is still planning-led, but it also contains the first working application boundaries for turning product ideas into verifiable engineering artifacts.

## What This Repository Is

This repository exists to support the design of a finance chatbot MVP that uses:

- GPT for conversation, intent understanding, and explanation
- MCP tools for deterministic financial calculations and structured data operations
- a specification and sprint workflow to keep AI-assisted work bounded, reviewable, and accurate

The deeper goal is not only to describe a future product, but to demonstrate a method for AI orchestration that treats planning, validation, and QA as first-class engineering work.

## Who This Repository Is For

This repository is for:

- students learning how to structure AI-assisted engineering work
- serious learners who want to see how specification-driven delivery can reduce ambiguity
- builders who want a documented path from idea to implementation without relying on vague prompts

## Example Product Versus Deeper Method

The example product is a finance chatbot MVP. The planned system is intended to use a language model for interaction and explanation, while delegating exact financial logic to deterministic backend and MCP-based tooling.

The deeper method is the more important teaching objective of this repository. The repository is meant to show how to:

- define requirements before implementation
- break work into clear sprint artifacts
- distinguish current repository facts from future plans
- apply QA rules to documentation so planning artifacts remain trustworthy

## High-Level Workflow

The repository follows a high-level workflow designed to make AI-assisted work reviewable:

1. Write or refine a specification that defines the problem, scope, constraints, and required outcomes.
2. Break the specification into sprint artifacts that describe focused implementation or documentation work.
3. Execute the sprint by creating or revising the relevant artifacts.
4. QA the resulting artifact to remove false claims, unclear wording, and mismatches with the actual repository state.

The current repository already contains sprint artifacts under `docs/_specs/` that establish this workflow direction. Future specification artifacts can be added alongside them as the documentation system matures.

## Development and Verification

This repository now includes a workspace-based application scaffold.

Current setup commands:

- `npm install`
- `npm run auth:hash-password -- <password>`
- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run format:check`

Current verification includes a working credentials-based login flow, a protected interactive chat workspace, and a protected API example. The workspace includes linting, formatting, type-checking, and a build step, but feature-level automated tests will be added in later sprints.

Environment setup starts from `.env.example`.

For Sprint 1, the auth flow expects:

- `AUTH_SECRET` for session signing
- `AUTH_DEMO_EMAIL` and `AUTH_DEMO_PASSWORD_HASH` for the demo credentials login
- optional `AUTH_DEMO_NAME`, `AUTH_DEMO_FINANCE_OWNER_ID`, and `AUTH_DEMO_ROLES` values to shape the trusted application session

The protected route is available at `/chat` and now renders the Sprint 2 chat workspace with a hero section, conversation timeline, quick prompts, loading feedback, and visible tool-backed response markers. The protected API example remains available at `/api/protected/mcp-context` after sign-in.

## Architecture Baseline

The Sprint 0 scaffold establishes the following code boundaries:

- `apps/web`: Next.js application shell and UI entry point
- `packages/auth`: authentication and session boundary types
- `packages/orchestration`: GPT orchestration boundary
- `packages/mcp`: MCP tool-layer boundary
- `packages/domain`: deterministic finance domain boundary
- `packages/persistence`: persistence-layer boundary
- `packages/validation`: shared runtime validation foundation

These packages are still intentionally lightweight, but they now include real auth/authz primitives, session-aware chat UI behavior, and MCP policy metadata that the protected workspace uses to distinguish tool-backed output from general assistant guidance.

## Current Repository Structure

The repository now includes both planning artifacts and an initial implementation scaffold:

```text
apps/
  web/
packages/
  auth/
  domain/
  mcp/
  orchestration/
  persistence/
  validation/
docs/
  AI_letter/
    letter.md
    letterGraph.md
  _specs/
    documentation-foundation/
      sprints/
        sprint-0-readme-rewrite.md
        sprint-1-documentation-foundation-spec.md
        sprint-2-example-spec-workflow-guide.md
        sprint-3-documentation-placement-rules.md
        sprint-4-documentation-qa-rules.md
    finance-chatbot-mvp/
      sprints/
        sprint-0-project-foundation-and-architecture.md
        sprint-1-authentication-and-authorization.md
        sprint-2-chat-interface.md
        sprint-3-gpt-api-orchestration-layer.md
        sprint-4-mcp-server-and-tool-layer.md
        sprint-5-financial-calculation-engine.md
        sprint-6-financial-data-model-and-storage.md
        sprint-7-visualization-support.md
        sprint-8-testing-strategy-and-quality-assurance.md
        sprint-9-cli-export-utility.md
```

## What Comes Next

The next stage for this repository is to build feature-level implementation on top of the current Sprint 2 chat baseline. That includes:

- orchestration and MCP tool contracts
- persistence and deterministic finance logic
- feature-level testing and CI quality gates

This repository should still be treated as an early-stage project foundation rather than a finished software product, but it now has a concrete workspace structure that later sprints can build on directly.
