# Procedural Generation Upgrade

To fulfill "dynamically procedurally generate diagrams":

### Implementation:
1.  **Refactored `App.jsx`**:
    - `CycleDiagram` and `NetworkDiagram` now use the `useMemo` hook to calculate node positions.
    - Added **random procedural jitter**: `(Math.random() - 0.5) * 20` to X/Y coordinates when initializing.

### Why this matters for Learning:
- **Uniqueness**: Every diagram is slightly different (like a fingerprint).
- **Organic Feel**: Removes the "stiff" computer-generated look, making it feel more like a human sketch.
- **Improved Retention**: The **von Restorff effect** (Isolation Effect) states that items that stand out (uniquely shaped/imperfect) are more likely to be remembered than uniform items.

This makes the app feel like a "Generative Art Engine" rather than just a chart tool.
