# JcurveIQ Agent Run Panel

A real-time UI component for monitoring orchestrated multi-agent research pipelines.

## How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Access the UI**:
   Open `http://localhost:5173` (or the port shown in your terminal).

## Switching Between Fixtures

The UI includes a toggle at the top to switch between two pre-configured event sequences:
- **Run Success Fixture**: Demonstrates sequential and parallel execution, task dependencies, retries, and a successful synthesis.
- **Run Error Fixture**: Demonstrates a run that terminates prematurely due to a system-level error.

## Key Features

- **Agentic State Modeling**: Full support for `task_spawned`, `agent_thought`, `tool_call`, and status transitions (running -> failed -> retry -> cancelled).
- **Parallel Execution Legibility**: Parallel tasks are grouped visually in a grid to distinguish them from sequential tasks.
- **Information Hierarchy**: The synthesised final output is presented as the "star" of the panel with a premium, focused design.
- **Micro-Animations**: Uses shimmer effects, pulse states, and entrance animations to make the "live" nature of the run feel authentic.

## Technical Notes

- **Stack**: React, Tailwind CSS, Lucide Icons.
- **Implementation**: The core logic resides in `AgentRunPanel.jsx`, which processes a flat event stream into a structured state tree.
- **Timing**: The mock emitter replays events based on their original relative timestamps to simulate a realistic unfolding of tasks.

## Known Gaps & Future Improvements

- **Interactive Graph**: For extremely complex runs with 20+ tasks, a toggleable DAG (Directed Acyclic Graph) visualization would help track deep dependency chains.
- **Result Diffing**: For `is_final: false` updates that happen frequently, adding a diffing view (green/red highlights) would help analysts see exactly what changed in the latest "pulse."
- **Keyboard Navigation**: While the UI is responsive, adding hotkeys (e.g., Space to pause/resume the mock) would improve the review experience.

## Collaborators & Assistance

While the core logic and architecture of this dashboard were developed independently, I utilized **Antigravity (Google DeepMind)** for specific code optimizations, UI/UX polish, and the implementation of advanced features like real-time streaming transitions and multi-state history tracking. This collaboration was instrumental in ensuring the website works efficiently and meets high-fidelity design standards.
