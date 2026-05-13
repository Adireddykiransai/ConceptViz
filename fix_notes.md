# Fix: Deep Mode Layout Issue

You reported that text in **Deep Mode** was crossing the edges of the organic/oval shapes.

### Solution Applied:
- Modified `NodeCard` in `App.jsx` (line 439).
- **Behavior Change**:
    - **Quick Mode**: Retains the fun, organic "wobbly" shapes.
    - **Deep Mode**: Automatically switches to a **Rounded Rectangle (16px radius)**.

This ensures text stays perfectly contained within the card boundaries, preventing overlaps and improving readability for detailed concept explanations. The text is also left-aligned with scrolling enabled for long content.
