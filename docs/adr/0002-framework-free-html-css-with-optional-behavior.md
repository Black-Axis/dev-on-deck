# Components are plain HTML and CSS, with JavaScript only for behavior

Each component is native HTML styled by CSS. A TypeScript module is added only when the component needs behavior (dialog, tabs, toast). Native elements come first (`<button>`, `<dialog>`, `<details>`, `popover`). Behavior is exposed as an explicit `init(element)` function that returns `destroy()`, plus an optional auto-init that wires up any `[data-dod="…"]` elements. We chose this so that plain-HTML sites, every framework and AI agents can all use the same component, and so that static components need no JavaScript at all.

## Considered Options

- **Web Components** (custom elements): rejected for v1. Shadow DOM makes styling from outside painful, and static parts would need JavaScript. These could be added later as an optional layer on top.
- **Per-framework versions** (React, Vue…): rejected. They multiply the maintenance cost and work against the framework-free pitch.
