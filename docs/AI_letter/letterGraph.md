# Build Specification for a Spending Graph MCP Tool

Dear Coding Agent,

Please act as the feature planner and implementation architect for a dedicated spending-graph MCP tool within the finance chatbot MVP. The application stack is TypeScript, Node.js, and Next.js, and the chatbot uses the GPT API for conversation. This graph tool must allow authenticated users to view visual summaries of their saved financial data, including categories such as rent, food, subscriptions, daily spending, transportation, utilities, and other expenses.

This document is planning-first. It should define the specification, architecture expectations, and sprint breakdown for the graph feature without falsely implying that the implementation already exists in the repository.

## Primary Objective

Define a graph-focused MCP tool that reads a user's saved financial data and returns structured, chart-ready data for frontend rendering.

At minimum, the planned tool must support:

- bar charts
- pie charts
- line charts
- scatter plots

These graphs should help users understand:

- category-based spending
- time-based spending trends
- relative proportion of expenses
- high-level financial patterns

The language model may explain the result in natural language, but it must not perform the graph math itself. All totals, aggregations, percentages, filters, and derived chart values must come from deterministic backend logic.

## Scope and MVP Boundaries

This graph feature should refine and extend the broader finance-chatbot planning work that already covers MCP tool behavior and visualization support.

At MVP scope, the graph tool must support:

- yearly spending by category
- monthly spending trend views
- pie-chart expense distribution views
- line-chart spending trend views
- scatter-plot spending views where point-based chart output is appropriate for the selected data shape
- category filtering
- date-range filtering where the graph mode supports it

For MVP, this feature is spending-focused. The planned graph behavior should treat expense records as the default source for charting. Income, transfers, and any non-expense transaction types are out of scope unless a later specification expands the feature deliberately.

If refunds, reversals, or uncategorized transactions exist in the data model, their treatment must be defined explicitly and applied consistently across all graph outputs.

## Core Functional Requirements

The graph MCP tool must support the following use cases:

- show a user's spending by category for a selected date range
- show monthly spending totals over time
- show yearly spending summaries
- show filtered visualizations based on selected categories
- support bar-chart, pie-chart, line-chart, and scatter-plot output modes where the selected grouping and data shape are valid
- allow the frontend to re-render graphs when category filters or date ranges change

The specification should make invalid combinations explicit. For example, it should define which grouping modes work with which chart types, and which time-filter parameters are allowed together versus rejected.

## Authentication and Data Ownership

This tool must be treated as a protected MCP tool.

Requirements:

- only authenticated users can access their graph data
- the tool must never accept a raw user id from the model as trusted input
- the authenticated application session must determine the active user
- all queries must enforce user ownership at the database and service level
- users must only be able to access their own spending records

The model must not decide authorization. Authorization must be enforced entirely server-side.

## Required Architecture Direction

The graph tool should follow the established architecture boundaries for the finance chatbot MVP.

### Frontend Layer

The frontend should:

- provide user controls for graph type, date range, and category filters
- render the graph using chart-ready JSON returned by the backend
- support switching between bar, pie, line, and scatter views when the selected configuration is valid
- display summaries and loading, empty, and error states

### GPT Orchestration Layer

The GPT layer should:

- understand the user's request
- choose the graph tool when appropriate
- explain the graph output in plain language
- avoid inventing graph values when tool results are unavailable or invalid

### MCP Tool Layer

The MCP tool should:

- receive validated chart request parameters
- fetch the authenticated user's relevant financial data
- aggregate and compute totals
- generate structured output for chart rendering
- return deterministic and consistent results

### Business Logic Layer

The business logic should:

- calculate grouped expense totals
- compute percentages for pie charts
- calculate totals for date ranges
- support grouping by category and month
- prepare reusable chart datasets

### Persistence Layer

The database layer should:

- store transactions and categories in normalized form
- support efficient date-range and category-based queries
- enforce ownership through user-linked records

## Tool Design Requirements

Create a dedicated tool such as:

- `get_spending_chart_data`

The exact name may change, but the tool's responsibility must remain narrow and explicit.

### Planned Input Contract

The tool should support inputs such as:

- chart type
- grouping mode
- date range
- selected year when applicable
- included categories

Possible parameters include:

- `chartType`: `bar`, `pie`, `line`, or `scatter`
- `groupBy`: `category` or `month`
- `startDate`
- `endDate`
- `year`
- `includeCategories`

The specification must clearly define:

- which parameter combinations are valid
- which parameter combinations are mutually exclusive
- which chart types support which grouping modes
- how invalid combinations are rejected
- what defaults apply when optional parameters are omitted

### Planned Output Contract

The tool output must be structured, predictable, and chart-ready.

At minimum it should include:

- `title`
- `chartType`
- `groupBy`
- `labels`
- `values`
- chart-series or point-series data required by the selected chart type
- `currency`
- `total`
- applied date-range information
- applied category-filter information
- conditional highlights such as `largestCategory` or `highestMonth` when those fields are relevant to the selected grouping

The output must be designed for frontend rendering rather than prose generation. The specification should also define how empty datasets are represented so the frontend can render a clear empty state without guessing from ambiguous output.

## Data Model Requirements

Ensure the financial storage model supports graph generation cleanly.

At minimum, the data model should account for:

- users
- transactions
- categories
- optional budgets for future graph comparisons

Transaction records should support:

- user linkage
- amount
- transaction date
- merchant or description
- category assignment
- transaction type

Category records should support:

- category name
- stable identifier or slug
- optional display metadata for later UI use

The specification should also define how uncategorized transactions are handled in graph outputs and how date boundaries are interpreted consistently for grouping and filtering.

## Spec and Sprint Requirements

Create a dedicated specification for this graph feature inside:

- `docs/_specs/finance-chatbot-mvp`

This feature should be written so it stays aligned with the existing MCP tool and visualization planning rather than creating a parallel spec system.

The spec must include:

- feature name
- purpose
- business value
- user stories
- functional requirements
- non-functional requirements
- acceptance criteria
- tool input schema requirements
- tool output schema requirements
- UI behavior expectations
- validation rules
- security requirements
- ownership-enforcement requirements
- logging and observability expectations
- dependencies
- testing requirements

Then convert this spec into implementation sprints.

Each sprint must include:

- sprint goal
- concrete implementation tasks
- test tasks
- deliverables
- risks
- done criteria

## UI and UX Requirements

The graph experience should be practical and easy to use.

At MVP level, include:

- graph-type toggle between bar, pie, line, and scatter when the selected configuration supports those modes
- date-range selector or equivalent time filter control
- category-filter checkboxes or an equivalent multi-select control
- summary label above or near the chart
- empty state when no data exists
- error state when loading fails

The UI should not depend on the model to format chart data. It should consume structured data from the graph tool and keep trusted graph values distinguishable from model-generated explanation.

## Validation Requirements

All tool inputs must be strictly validated.

Validate:

- allowed chart types
- valid date ranges
- valid category filters
- supported grouping modes
- valid combinations of time-filter parameters
- empty data conditions
- malformed requests
- unauthorized access attempts

Return safe, consistent errors for invalid requests.

## Logging and Observability

The system must log graph-tool usage in a useful and safe way.

At minimum, log:

- authenticated actor identifier or equivalent internal user context
- tool name
- timestamp
- requested chart type
- grouping mode
- applied date range or year filter
- selected categories
- success or failure result
- validation or authorization failures

Do not expose sensitive internal details in user-facing responses.

## Testing Requirements

You must define positive, negative, and edge-case tests for this feature.

These must be planned across:

- unit tests
- integration tests
- end-to-end tests

Unit tests should cover:

- category aggregation logic
- monthly grouping logic
- percentage calculations for pie charts
- time-series output generation for line charts
- point-series output generation for scatter plots
- empty-dataset handling
- validation logic
- label and value formatting

Integration tests should cover:

- authenticated tool execution
- database queries for user-owned transactions
- graph-dataset generation from stored records
- filtered queries by category and date range
- blocked unauthorized access
- invalid-parameter handling

End-to-end tests should cover:

- logged-in user requests a spending graph
- chatbot invokes the graph tool
- graph renders correctly in the UI for supported chart types
- category filters update graph results
- switching between bar, pie, line, and scatter works correctly when supported
- empty-state behavior for users without data
- unauthorized users are prevented from access

Be explicit about positive, negative, and edge cases for each test layer.

## Engineering Standards

The implementation plan must follow:

- SOLID principles where they improve clarity and maintainability
- appropriate design patterns only where they solve a real problem
- clean separation of concerns
- deterministic calculations
- reusable service abstractions
- clear interfaces between UI, tool execution, business logic, and persistence

Do not over-engineer the solution, but do not allow graph logic to become mixed directly into the chat layer.

## MVP Acceptance Criteria

When implementation begins later, this feature is considered complete at MVP level when:

- an authenticated user can request a spending graph
- the backend returns correct chart-ready data
- the frontend renders bar, pie, line, and scatter charts correctly when the selected configuration supports them
- category and date filters work
- the model explains the result using tool data
- unauthorized access is blocked
- planned test coverage exists across unit, integration, and end-to-end layers
- the feature is documented under `docs/_specs/finance-chatbot-mvp`

## Expected Deliverables

I expect the following deliverables from the planning and implementation process:

- a dedicated graph MCP tool spec under `docs/_specs/finance-chatbot-mvp`
- a sprint breakdown for graph-tool implementation
- the tool schema definitions
- backend aggregation and formatting logic when implementation begins
- authenticated graph-data access when implementation begins
- frontend graph-rendering integration when implementation begins
- unit, integration, and end-to-end test coverage when implementation begins
- documentation of how the graph feature works and how it can be extended later

## Execution Guidance

Work systematically. Start by defining the graph feature boundary, then the tool schema, then the data aggregation logic, then the UI contract, and then the testing expectations.

Do not treat this as a loose visualization helper. Treat it as a proper product feature with a clear contract between the chat system, the MCP tool, and the frontend.