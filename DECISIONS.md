# Design Decisions: Agent Run Panel (Cockpit Edition)

This document outlines the core design philosophy and specific architectural decisions made for the JcurveIQ Agent Run Dashboard. Each decision addresses an intentionally under-specified requirement from the project brief.

## 1. Agent Thoughts: Strategic vs. Granular Reasoning
**Decision:** Coordinator strategy is displayed as a high-level "Mission Plan" in the header (collapsible but prominent), while task-level agent thoughts are hidden behind a "Messaging" icon in each task card.
**Reasoning:** The user for this dashboard is an **Analyst** who needs to understand the "why" behind the results but can't be overwhelmed by every minor logic step. By surfacing the Coordinator thoughts at the top, we establish trust in the overall strategy. The granular thoughts in task cards are "on-demand" for when a result looks suspicious or a task fails, allowing for a "Developer/Researcher" mode without cluttering the primary view.
**Reconsideration Signal:** If user testing shows that analysts frequently ignore the result summary and go straight to the thoughts to verify data sources, I would move task thoughts to an "always-on" sidebar or a dedicated "Reasoning" tab.

## 2. Parallel Task Layout: Grouped Convergence
**Decision:** Parallel tasks are visually wrapped in a shared container with a "Group" header and a distinct background glow. They are stacked vertically but use a "connection spine" to indicate they belong to a single spawning event.
**Reasoning:** Traditional horizontal columns break down on smaller screens and make it hard to read long tool outputs. A vertical stack with a visual "Grouping" wrapper maintains consistency in reading flow while clearly communicating that these tasks are non-sequential. This layout mimics the way humans read log groups while using modern UI affordances (like the shared spine) to denote concurrency.
**Reconsideration Signal:** If the number of tasks in a parallel group regularly exceeds 5, the vertical height will become a bottleneck. In that case, I would transition to a "Grid View" for parallel groups to maximize information density.

## 3. Partial Outputs: The "Hero Pulse" Strategy
**Decision:** Only the single most recent `partial_output` is shown in the active area of a task card. Previous partials are archived into a "Live Stream History" drawer within the card.
**Reasoning:** In agentic workflows, partial outputs are often incremental (e.g., "Fetched page 1", "Fetched page 2"). Showing every single pulse inline creates a "wall of text" that obscures current progress. The "Hero Pulse" strategy keeps the UI feeling alive and reactive without losing the audit trail. This prioritizes "What is the agent doing *now*?" while acknowledging the importance of the history.
**Reconsideration Signal:** If partial outputs are frequently non-redundant (e.g., they form a growing narrative or a list of found items rather than status updates), I would switch to a continuous streaming log view.

## 4. Cancelled Status: The "Pruned" Philosophy
**Decision:** A task cancelled with `reason: "sufficient_data"` is labelled as **PRUNED** with a neutral **Teal/Aqua** color scheme and a "Zap" (Efficiency) icon.
**Reasoning:** Standard "Cancelled" labels often imply error or user intervention, which can alarm an analyst. By using the word "Pruned" and a teal color (associated with optimization/cleanliness), we communicate that this was an intentional, positive choice by the Coordinator to save time/resources. It transforms a perceived "failure to complete" into an "optimization success," reflecting the intelligence of the system.
**Reconsideration Signal:** If users still express confusion about why a task didn't finish, I would add an explicit "Optimizer Logic" tooltip explaining exactly *why* the data was considered sufficient.

## 5. Task Dependency Display: Implicit Resolution
**Decision:** Dependencies are shown as interactive "Link Pills" (e.g., `Ref: t_001`). If a dependency is cancelled/pruned, the pill remains but is grayed out, and the UI relies on the successful start of the dependent task as an "Implicit Resolution."
**Reasoning:** In a complex DAG, the failure or pruning of a dependency doesn't always block the downstream task (as seen with `t_005` starting even though `t_004` was pruned). The UI should reflect the *intent* (it depended on t_004) but focus on the *reality* (it's proceeding regardless). Showing the pills allows the user to trace data lineage without cluttering the view with complex arrows or empty states.
**Reconsideration Signal:** If users need to know exactly which *piece* of data was missed from a pruned dependency, I would add a "Data Gap" indicator to the dependent task's output area.

---

## Reflections: The Hardest Part & Schema Evolution

The most challenging aspect of making the **agentic state** legible was representing the **non-linear lifecycle of a task** (Running -> Failed -> Retrying -> Cancelled/Pruned). A simple status label fails to capture the "struggle" of an agent; I implemented a dedicated **Status Timeline** that visualizes every transition, ensuring the user understands that a "Failed" status is often just a temporary hurdle in an autonomous retry loop.

If I were to change one thing about the **event schema**, it would be the introduction of a dedicated `parent_group_id` for all events. Currently, we infer parallelism via `parallel_group` and dependencies via `depends_on`, but a unified group ID would allow the frontend to instantly "sub-grid" entire logical branches of the orchestration without expensive state derived-logic, making it significantly easier to render complex nested trees in real-time.
