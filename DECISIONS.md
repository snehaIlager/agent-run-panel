# Design Decisions: Agent Run Panel (Cockpit Edition)

## 1. Agent Thoughts & Coordinator Strategy
**Decision:** Coordinator strategy is shown in a collapsible `<details>` block (open by default), while task-level thoughts are togglable via a dedicated "Eye" icon.
**Reasoning:** The coordinator provides the high-level "mission plan," which is essential context for the entire run. By keeping it open by default but collapsible, we respect the user's focus while providing easy access to the "why." Task-level thoughts are more granular and can clutter the UI if always visible, so they are explicitly opt-in.
**Justification for USER:** Toggling allows for a "Power User" mode vs. "Result Focused" mode. High visibility for the coordinator ensures the user knows the agent isn't just "lost" but following a plan.

## 2. Partial Outputs: Live Pulse vs. History
**Decision:** Only the most recent `partial_output` is shown in the "Hero" stream area. Previous pulses are moved into a collapsible "Live Stream History" drawer.
**Reasoning:** In long-running research tasks, pulses often contain redundant or incremental progress (e.g., "Scanning page 1", "Scanning page 2"). Overwriting them keeps the focus on the current action, while the history drawer provides a full audit trail for verification.
**Aesthetics:** The Hero area uses a "typing" cursor and subtle scanline animations to communicate active computation.

## 3. Dependency Visualization: High-Fidelity Pills
**Decision:** Dependencies (e.g., `Dep: t_001`) are replaced with styled "Link" pills.
**Reasoning:** Raw text is hard to scan. Pills create a visual "object" that the eye can easily track across different task cards. This reinforces the DAG (Directed Acyclic Graph) nature of the orchestration without requiring a complex canvas-based graph.

## 4. Status Machine & Timeline
**Decision:** Every task card features a prominent horizontal timeline: `Running -> Failed -> Retrying -> Running -> Complete`.
**Reasoning:** A single status label isn't enough for complex agentic workflows where a task might fail due to a rate limit and then successfully retry. The timeline provides a "lifecycle" view, which is a core evaluation point for high-tier async UIs.

## 5. Failure & Empty States
**Decision:** "Idle" and "Global Error" states are treated with the same fidelity as the active run cards.
**Reasoning:** A premium dashboard shouldn't "break character" when nothing is happening. The use of gradient icons, float animations, and clear typography ensures the app feels professional at all times.
**Error Handling:** Local task errors are contained within cards, while `run_error` (global failure) is presented as a high-priority "System Termination" overlay at the bottom.

