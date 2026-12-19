# The Gallery stays a static Astro site, with Astro's client router for in-place navigation

The Gallery must feel like a single page application: moving between pages does not reload the page, and the Consumer's choices survive the move (Theme, direction, the chosen code tab, the search text, the sidebar's scroll position). We keep the Gallery as a static Astro site and turn on Astro's client router (`<ClientRouter />` from `astro:transitions`) in the shared layout. Links then swap the page in place, with view transitions. The header and the Components sidebar are marked `transition:persist`, so they are not rebuilt and keep their state. Settings that must also survive a full reload or a new tab (Theme, direction) are kept in `localStorage`.

Every page is still built ahead of time as plain HTML with its own address. Search engines, shared links, the AI endpoints (`llms.txt`, `llms-full.txt`, the static JSON API) and the Playwright tests that drive the built Gallery keep working unchanged, and a page still works when JavaScript fails to load.

## Consequences

- Scripts that set up a page must run again after each swap. Component Behavior on Gallery pages is started on `astro:page-load` and torn down before the next swap, through the `init(element)` / `destroy()` pair from ADR-0002.
- The Gallery itself stays framework-free, like the Components it shows (ADR-0002), and ships almost no JavaScript beyond the router and the Components' own Behavior.
- Playwright covers in-place navigation: the page does not reload, and Theme, direction and the sidebar's scroll position survive a move between pages.

## Considered Options

- **Next.js (React)**: rejected. Its layouts would keep state between pages and it can build a static site, but every page would ship React, and React's control of the page conflicts with Component Behavior that changes the page directly (Dialog, Tabs, Dropdown). Building the Gallery from dev-on-deck's own Components (spec #1) would then need wrappers or raw HTML injection. No planned feature needs its server features, and spec #1, #28 and the walking skeleton would be redone.
- **SvelteKit or Nuxt**: rejected for the same reason: a UI framework inside a framework-free kit, for no feature we need.
- **Vite with plain TypeScript and a hand-written router**: rejected. It is framework-free, but routing, building a page per Component for search engines and the AI endpoints would all be ours to build and maintain.
- **A client-only application (React or Vue with Vite)**: rejected. Pages are empty until JavaScript runs, which hurts search engines and AI agents reading the Gallery.
