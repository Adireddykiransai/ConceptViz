# Functional Flow & Mechanism Upgrade

To fulfill the request for explaining "how things function" (processes, code, mechanisms):

### 1. New "Flow" Animation 🌊
I added a `animate-flow` CSS class in `index.css`:
- **What it does**: Animates the `stroke-dashoffset` of SVG lines.
- **Visual Effect**: Connection lines now appear to "move" or "flow" (like water in a pipe, data in a wire).
- **Application**: Applied to **Cycle**, **Timeline**, and **Network** diagrams.

### 2. "Mechanism" Logic Upgrade ⚙️
I updated the **System Prompt** (`App.jsx`):
- Explicitly handles queries like "How X works" or "Mechanism of Y".
- Maps these to **TIMELINE** (Linear Sequential Process) or **CYCLE** (Looping Process).
- **Instructions**:
    - "Nodes MUST be sequential steps (1. Intake, 2. Compression...)"
    - "Analogy: Compare the mechanism to something familiar."
    - "Code: Compare variables to buckets, loops to racetracks."

### Result:
The app can now effectively visualize active processes like:
- **Car Engine**: Intake -> Compression -> Combustion (Timeline/Flow)
- **Code Execution**: Step 1 -> Loop -> End (Cycle/Timeline)
- **Nature**: Water Cycle (Cycle with flow animation)

This adds a layer of "motion" that helps explain *function*, not just structure.
