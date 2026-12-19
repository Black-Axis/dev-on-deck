# Handoff: dev-on-deck Gallery design prototype

## Goal of the next session

Keep iterating on the **Gallery website prototype** with the user until they approve it. After approval, link the prototype in a comment on GitHub issue #28. Then, only if asked, extend the prototype to the rest of the website (more pages, states and responsive views).

The Gallery is dev-on-deck's website: Consumers browse, preview and copy Components there, and AI agents read the AI endpoints it serves.

## Where things are

- **Prototype (Design canvas artifact)**: https://claude.ai/artifact/4gpchcyeu5UC8PkyMvHnbi
  - slug `1ddac461-e5af-4a3d-8084-351951787001`, title "Gallery Prototype". Live version when this was written: `1797662761-f401`. Always call `get_artifact` and `read_file` first: the user edits the canvas by hand, and other Claude sessions also edit it (see "Working rules").
  - The canvas has two **pages**: **Desktop** (id `desktop`, every 1440px board and the title note) and **Mobile** (id `mobile`, every 390px board, in one row starting at y 0). Every board entry in `project/canvas.json` carries `page`; put new boards on the right page.
  - Boards in `project/canvas.json`:
    - `Main.dc.html`: Home page.
    - `Component.dc.html`: Button Component page (interactive: Variant, Size, State, Light/Dark and LTR/RTL toggles, plus code tabs).
    - `PageLoader.dc.html`: "Loader: whole page".
    - `ComponentLoader.dc.html`: "Loader: Component".
    - `Components.dc.html`: "Components page" (the full list; interactive).
    - `MobileHome.dc.html`, `MobileComponent.dc.html`, `MobileMenu.dc.html`: phone views (390px wide), under the Home board.
    - `MobileSearch.dc.html`, `MobileSearchResults.dc.html`: mobile search, added by the other Claude session.
    - `Changelog.dc.html`: "Changelog page" (interactive), right of the Components page.
    - `NotFound.dc.html`: "404 page" (interactive), right of the Changelog page.
    - `MobileChangelog.dc.html`, `MobileNotFound.dc.html`: "Mobile: Changelog" and "Mobile: 404", in the mobile row.
    - `Dialog.dc.html` ("Component page: Dialog") and `MobileDialog.dc.html` ("Mobile: Dialog page").
    - `Search.dc.html`: "Search open (press /)", the desktop search panel.
    - `Agents.dc.html` ("For AI agents page") and `MobileAgents.dc.html` ("Mobile: For AI agents").
    - `Tokens.dc.html` ("Tokens page") and `MobileTokens.dc.html` ("Mobile: Tokens").
    - `MobileComponents.dc.html` ("Mobile: Components"), in the mobile row right of "Mobile: Tokens".
    - `Draft.dc.html` ("Component page: Switch (Draft)"), right of the Tokens page, and `MobileDraft.dc.html` ("Mobile: Switch page (Draft)"), at the end of the mobile row.
    - `LightHome.dc.html` ("Home page (light Theme)") and `LightComponent.dc.html` ("Component page: Button (light Theme)"), on the Desktop page directly under the dark Home and Button boards (y 3400).
    - `Focus.dc.html` ("Keyboard focus and skip link"), at the right end of the Desktop row (x 16720), interactive.
    - The user moves boards by hand; always place new boards from the live `canvas.json`, never from memory.
  - Local source used for publishing: `C:\Users\LastOS\AppData\Local\Temp\claude\s\559472843377\scratchpad\proto\project\` (later boards: `...\scratchpad\proto2\` to `...\scratchpad\proto9\`; `proto9` holds the light boards and the scripts `addswitch.py` and `mklight.py` one level up). It may be gone or stale; re-read the live files with `read_file` (`paths`) before editing.
  - The "Theme playground" Home section draft was **dropped** by the user (the Home page already has enough sections). Don't bring it back.
  - It was made from the account's **Design** artifact type (type slug `bcd2878f-a88d-4094-a616-8e39d8a5fd8a`). Read `SKILL.md` and `artifact-type/reference/format.md` for the `.dc.html` syntax (`{{holes}}`, `sc-for`, `sc-if`, `DCLogic`).
- **Repo**: `D:\Libraries\dev-on-deck` (GitHub `Black-Axis/dev-on-deck`, git remote named `repo`).
- **Spec**: GitHub issue #1 (Gallery features: "Gallery" under Implementation Decisions; user stories 1–18 and 48–56).
- **Gallery design ticket**: #28 "Gallery design: home page, layout and Component page" (acceptance criteria = scope of the design). Related tickets: #9 (copy UX: code tabs, Requires box, download zip), #10 (AI endpoints), #7 (Tokens and Themes).
- **Vocabulary**: `GLOSSARY.md` in the repo (Consumer, Component, Variant, State, Part, Slot, Status, Draft/Stable, Requirement, Gallery…). Use these terms.
- **Design-relevant ADRs** in `docs/adr/`: 0005 (Variants as data attributes, shown in the code tabs), 0007 (tiered Tokens, OKLCH), 0008 (logical properties, RTL, container queries), 0009 (per-Component version).
- **Gallery code (walking skeleton, plain on purpose)**: PR #27 into `dev`, under `apps/gallery/` (Astro). The design is implemented later in #28, not now.

## Decisions the user made about the design

### Look

- Visual direction: a clean developer-tool style (calm, whitespace, strong type), with Inter / Inter Tight and JetBrains Mono for code.
- **Dark is the default Theme**, with **Vercel-style colors** for the website:
  - page `#000000`; header, cards and panels `#0a0a0a`; raised surfaces `#111111`; code blocks `#050505`
  - lines `#1f1f1f`, stronger lines and button borders `#2e2e2e`
  - text `#ededed`, secondary text `#a1a1a1`, muted text `#8f8f8f`
  - accent `#0070f3` (white text on it), accent text and links `#52a8ff`, accent tint `#0a1d36`
  - Status colors: Stable `#0d2818` / `#62c073`, Draft `#2e1d04` / `#f5a623`, error `#ff6166`
- **The website's own buttons follow Vercel's flat style** (no gradient, no glow):
  - Primary ("Browse components", "Show all components", "Download all (.zip)"): background `#ededed`, text `#0a0a0a`, 6px corners, weight 500; hover `#cccccc`.
  - Secondary (Copy / Copied, Theme and direction toggles, Requires "Copy"): background `#0a0a0a`, border `#2e2e2e`, 6px corners, weight 500; hover background `#1f1f1f`, border `#454545`.
- **The Components Consumers copy keep their own look.** The Button preview (all Variants, light and dark) keeps its original colors (dark Primary `#6d8cff` with dark text). The user rejected restyling it and rejected a blue glow on buttons.
- Logo: a light rounded square with its top-right corner open, and a blue dot sitting in the gap (a Component dropping into place). Thread resolved by the user.

### Light Theme and the Theme switch

- Every desktop header has, right of the search box, a 40px square Theme button (sun icon in dark, "Switch to light Theme"; moon icon in light, "Switch to dark Theme") and an "LTR" direction button. The Home page had them first; the rest now match. Mobile keeps its Dark and RTL buttons in the menu.
- Light website colors (Vercel-style, mirror of dark): page `#ffffff`; header, cards and panels `#fafafa`; raised `#f2f2f2`; code blocks `#f5f5f5`; lines `#eaeaea`, stronger lines `#d4d4d4`; text `#171717`, secondary `#4d4d4d`, muted `#666666`; accent `#0070f3`, accent text and links `#0060df`, accent tint `#e9f2fe`; Stable `#e6f6ea` / `#297a3a`, Draft `#fff4e0` / `#a35200`, error `#da2f35`.
- Light buttons: Primary flips to background `#171717` with text `#fafafa` (hover `#383838`); Secondary is `#fafafa` with a `#d4d4d4` border.
- In the light website the Component previews start in the light Component Theme; the preview's own Dark/Light toggle still works.

### Keyboard focus and skip link (one board for every page)

- Focus look: 2px solid accent ring (`#0070f3`), 2px outside the control, following its corners; same in dark and light (at least 3:1 against the page). Only for keyboard focus (`:focus-visible`); never removed or replaced by a color change. Focused items scroll clear of the sticky header (scroll margin = header height + 16px). Forced colors: the ring uses the system Highlight color. Values come from the Focus ring Tokens.
- Skip link "Skip to main content": the first Tab stop on every page; hidden above the top edge until focused, then slides in at the top start corner (top right in RTL) with the primary button look; Enter moves focus to the main content. Same on mobile.
- The board has a try-it demo (Tab / Shift+Tab / Enter buttons step a ring through a mini Button page in keyboard order, with Dark/Light and LTR/RTL), a row of real buttons for the real Tab key, the rules, the skip link in 3 steps, and nine website controls shown focused in both Themes.

### Content and layout

- Home intro: minimal. Headline, one line, one "Browse components" button. **Nothing on the page may repeat.**
- No release versions in page copy (the heading is just "Components").
- Line under "Components": "Accessible and keyboard-ready out of the box."
- Components grid on Home: two rows only (8 cards). The second row fades out, with a centered "Show all components →" button that goes to the Components page.
- Header: sticky on both pages. Navbar: Components, Tokens, For AI agents, Changelog, GitHub. Search shows a `/` key hint (press `/` to search).
- Button page: the Components sidebar is sticky under the header.
- "Copy all (.zip)" is a download, so it reads "Download all (.zip)".
- Footer (same on every page): logo and wordmark, one line, an MIT license pill, link columns (Library; Project with GitHub and Black Axis), and one **centered** bottom line "© 2026 Black Axis. All rights reserved." (Black Axis is the link; set on every page, desktop and mobile). The user removed "Copy it. Ship it. Make it yours." twice: never bring it back. No GitHub icon, no versions, no `llms.txt` links. The author is **Black Axis**, linked to https://github.com/Black-Axis.
- Footer effects: a tiny dot grid that reacts to the mouse, and a top gradient line that opens from the center to both sides as the footer scrolls into view.
- Loaders:
  - Whole page: black screen; the logo draws itself and the blue dot drops into its corner; a center-out progress line; "Loading components…".
  - Component: skeleton placeholders for the page, and the Button "assembling" in the preview (icon, label and arrow fly in, then it fills).
  - Both respect reduced motion. They are separate boards.
  - Component pages (decided): when the page opens, the preview area shows shimmering placeholder blocks for about 1.4 seconds, then the real Component fades in. Skipped under reduced motion. Built into the Button page, desktop and mobile; the template carries it to every Component page.

### Components page

- Heading "Components" with a count line; a toolbar that sticks under the header: a filter box (name and description), kind chips with live counts (All, Static, Forms, Behavior), a Status switch (All, Stable, Draft), and a Grid/List view switch.
- Grid view groups cards by kind. Each card: mini preview, name, Status pill, one-line description, file badges (HTML, CSS, plus TS for Behavior). The Button card opens the Button page.
- List view: a table (name, kind, Status, files, "Use it to").
- Empty state: "Nothing on deck for '…'" with "Clear filters".

### Changelog page

- Versions are fine here (the user kept them "as is"); the "no versions" rule is for the other pages' copy.
- Heading "Changelog", one line ("When a Component you copied changes, the entry tells you which files to copy again."), and a "Releases on GitHub" secondary button.
- Releases on a vertical timeline, newest first, the newest marked "Latest" with a blue node. Each release: version (mono), date, a one-line summary, and a list of changes.
- Each change: a type pill (Added green, Changed blue, Fixed gray, Breaking red), the Component name as a link, one sentence, and, when copied code changed, "Copy again:" with the file names. This fits Copy-in: Consumers learn which files to re-copy.
- Left column (sticky): the "Type of change" filter and a list of releases to jump to. The user rejected the first filter (a wrap of pill chips); the approved one is a panel with a header ("Type of change", plus "Reset" when a filter is on) and full-width rows: a tinted icon box (list, plus, arrows, check, exclamation), the label, and a count pill. The chosen row gets a darker background, a 2px blue bar on its left edge and a light count pill.
- Empty state when a filter has no changes: "No … changes yet" with "Show all changes".
- Releases, dates and entries are sample content, and the page says so.

### 404 page

- The logo mark with its blue dot drifted out of the gap (a dashed ring marks where it belongs); the dot floats and pulses (stops with reduced motion).
- "ERROR 404" (mono, blue), "This page is not on deck.", "The link may be old, or the Component has a new name."
- The wrong address (`/components/buton`, typo underlined) with "Did you mean Button?".
- A working search field (with the `/` hint on desktop) that lists matching Components.
- "Browse components" (primary) and "Go home" (secondary); a row of "Often visited" Component links.
- A faint dot grid behind the content; the usual header and footer.

### Component page template (decided)

- Every Component page uses one template filled from that Component's metadata. The Button page (a Component with no script) and the Dialog page (a Component with a script) set the template; the other Components do not get their own boards.

### Draft Component page (Switch)

- Shows how any Draft Component looks; Switch is the example (Behavior, `v0.2.0`, "Has a TS file"). Same template as the Button and Dialog pages.
- Draft label: amber pill with a pencil icon. In the Components sidebar (and the mobile menu list) every Draft Component has a small amber dot.
- Draft notice under the title: an amber-edged panel, "Switch is a Draft": you can copy and try it, but its markup, class names and Variants may change before it is Stable; the Changelog will say which files to copy again. Beside it a 7-segment bar ("5 of 7 checks passed", 71%), "See what is left ↓" and "Follow on GitHub ↗".
- Copy and Download stay enabled for Drafts. One amber line above the code: "Draft code. Check the Changelog before you update a copy you already use." The preview carries a small "Draft preview" tag.
- New section "Definition of done": the 7 checks from spec #1, numbered. Passed ones get a green tick; missing ones an amber mark, an amber edge and a reason (sample: tests for Enter and the disabled Tab order are missing; the thumb disappears in forced colors). Closing line: when all pass, the Component becomes Stable and the Changelog says so.
- Preview: a working Switch (Email notifications) with Size sm/md, State Off/On/Disabled, Dark/Light and LTR/RTL (the thumb moves the other way in RTL). Requires: `tokens.css` and `field.css` (another Component).
- Mobile: stacked notice with two 44px buttons ("What is left ↓", "GitHub ↗"); the Definition of done is a fold that starts open and shows "5/7"; the other sections fold; sticky bottom bar as on the other mobile Component pages.
- Checks, versions and changelog are sample content.

### Dialog page

- Same layout as the Button page; breadcrumb "Components / Behavior"; a "Has a TS file" tag beside the Stable pill.
- Preview: a mock page card with an opener button; the Dialog starts open over a dimmed backdrop. Variant: Default ("Rename project", with a labelled field and hint) or Alert ("Delete this project?", warning icon, red Delete; a backdrop click does not close it). Size sm / md / lg changes the width. State Open / Closed. Dark/Light and LTR/RTL as on the Button page. The Dialog uses the Consumers' Component colors, not the website's.
- All four code tabs are on (HTML, CSS, TS, JS), each with a one-line note; the code follows the chosen Variant and Size.
- Requires lists another Component (`button.css`, pill "Component", with a link to the Button page), plus Tokens and icons.
- New section "How it behaves": focus stays inside, focus comes back to the opener, the page waits, the Alert asks for a choice.
- Keyboard: Esc, Tab, Shift+Tab, Enter. Dialog Component tokens and changelog (sample).
- Mobile: the same content stacked; controls scroll sideways; Cancel and the confirm button share the width; 44px close button and field; "How it behaves" is open, the other sections fold.

### Search (desktop)

- Pressing `/` opens a search panel (640px) over the dimmed, blurred page.
- Empty: "Recent" Components and "Pages" (Tokens, For AI agents, Changelog, All Components).
- Typing: matching Components and pages, matched letters highlighted, Status pill, result count. Nothing found: "Nothing on deck for '…'" with common searches.
- Arrow keys move a highlight (darker row, blue left bar, ↵ hint); Esc clears. Bottom bar: ↑ ↓ Move, ↵ Open, Esc Close, and "Using an AI agent? Point it at /llms.txt".
- The results list uses the same scrollbar as the page (user request).

### For AI agents page

- Hero: "Hand your AI agent the whole kit.", "See the endpoints" and "Copy the agent prompt"; beside it an animated agent session (reads `/llms.txt`, fetches `dialog.json`, writes the files).
- "Four endpoints" (from #10): `/llms.txt`, `/llms-full.txt`, `/api/components.json`, `/api/components/<name>.json`. Picking one shows a sample response with "Copy URL" and "Open".
- "Use it in three steps", plus a prompt to paste into an agent. The site address is not decided, so the prompt shows a `[GALLERY URL]` placeholder.
- "What each Component tells an agent": the eleven metadata facts from ADR 0006. Notes: built from metadata at build time; an MCP server and a CLI come later.
- Mobile: stacked; endpoints are a tappable list with the sample under it.

### Tokens page

- Heading, one line, "Download all (.zip)" (CSS, SCSS and DTCG JSON).
- Three tier cards (Palette → Semantic → Component, from ADR 0007) that also act as the tier filter; Semantic is the default.
- A sticky bar: text filter, Theme Dark/Light (changes previews and values), "Copy as" CSS/SCSS (changes the names shown and copied).
- Sections: Color, Spacing, Typography, Radius, Shadow, Motion, Z-index, Focus ring, and Component tokens; a sticky "On this page" list with counts.
- Each row: a live preview, the name, a description, the OKLCH or other value, what it points to (→ …), and Copy. Motion previews stop under reduced motion.
- Names follow the repo's `tokens.css` (`--dod-color-accent`, `--dod-space-sm`, `--dod-button-bg`…); the full scales and values are sample content until #7 chooses them.
- Mobile: stacked tier cards; the sticky bar holds the filter, both switches and sideways section links; 44px copy buttons that turn into a check.

### Mobile

- Sticky 56px header: logo, search button, menu button (☰ / ✕).
- Menu: large navbar links ending in a right arrow (→), Dark and RTL buttons at the bottom; on Component pages it also holds the full Component list (it replaces the sidebar). No visible scrollbar (touch scrolling).
- Home: stacked intro with a full-width "Browse components", stacked "Why" cards, kind chips that scroll sideways, 4 cards and "Show all components →", the AI endpoints as full-width rows.
- Button page: the breadcrumb opens the menu; Variant, Size and State controls are sideways-scrolling rows inside the preview panel (they fade at the right edge); code tabs scroll; "When to use", "Keyboard", "Component tokens" and "Changelog" fold open and closed; a sticky bottom bar holds "Copy HTML" (sized to its text) and "Download all (.zip)" with the download icon, matching desktop. The Loading state shows the spinner and the other States the check icon, as on desktop.
- Every tap target is at least 44px tall.
- Search: the other session built a search overlay (field, Cancel, suggestions, results). Its open questions are in its comment thread.
- Changelog: the "Type of change" filter becomes one sideways-scrolling row of chips (same icon and count; the chosen chip gets a blue border) that sticks under the header, with "Reset" on the right. The timeline moves closer to the edge; each change stacks pill, text and "Copy again:". No release jump list.
- 404: centered and stacked; the search field has no `/` hint; "Browse components" and "Go home" are full width; "Often visited" links are 44px tall.
- Components page: heading and count line; a bar that sticks under the header with a full-width filter box, a three-part Status switch (Any · Stable · Draft, each with its colored dot and a count that follows the chosen kind), and kind chips with counts that scroll sideways. A "Showing X of 16" line with "Reset" when a filter is on. Cards are grouped by kind; each is one row: small preview on the left, then name, Status pill, description and file tags. Button and Dialog open their mobile pages. No Grid/List switch on mobile (the rows already work as a list). Empty state as on desktop.
- The Status control went through two rejected versions: a button that cycled through the three values (it hid the other options and changed width), then a dropdown with a dot and a down arrow (built by the other session). The user chose the three-part switch.

### Added through the other Claude session (check the live files)

Another Claude session (claude.ai) also answered canvas comments. From its replies it added: a "Why dev-on-deck" section with three cards, page-load animations for the hero boxes, and, as the user chose "1, 4, 2" from its list, "How it works" in three steps, a closing call to action and a live code preview. Read the live `Main.dc.html` to see what is actually there. "How it works" and the closing call to action may clash with the "nothing repeats" rule; raise that with the user.

## Open questions for the user

- The light boards and the focus board haven't been reviewed on screen yet. The light boards were made by swapping colors with a script. The Home page's sample section may need color fixes.
- Component Theme default: the Components still follow the system setting (#7). Only the website is dark by default.
- Implementing the Vercel-style website colors means updating #28 (and possibly #7) once the prototype is approved.

## Not yet designed (likely next)

- Done: Changelog, 404, Dialog, desktop search, For AI agents and Tokens (desktop and mobile), the mobile Components page, the Draft Component page (desktop and mobile), the desktop Theme switch and the light Theme boards.
- Not needed (agreed with the user): About, Blog, Pricing, Sign-in or separate Docs pages.
- Done too: the keyboard focus look and the skip link, on one board. Every planned design is now drawn; the prototype waits for the user's review and approval.

## Working rules from this user

- Never `git commit` or `git push` without an explicit, separate instruction (saved in memory).
- Every new GitHub issue gets: milestone, assignee, issue type, the organization's Priority/Effort/Start/Target fields, label, parent and blocked-by links (saved in memory).
- Write plainly, and explain jargon when asked.
- "Buttons" without more context means the **website's** buttons, not the Components Consumers copy. Ask when unclear.
- Prototype changes come through canvas comments and through chat. Answer each canvas comment in its thread (`reply_comment`), change the canvas source first, and republish with `publish_files` (mode `patch`, current `base_version`).
- **Only one Claude session should work on the prototype.** Two sessions answering the same comments raced and overwrote each other. If a publish conflicts, re-read the live files and redo the change on them; never send old content.

## Suggested skills

- `mattpocock-skills:prototype`: for further design exploration.
- `mattpocock-skills:grilling`: if the remaining pages need decisions before they're drawn.
- `mattpocock-skills:domain-modeling`: if a new Gallery term or decision comes up (glossary/ADR).
- Load `mcp__claude-artifacts__*` tools via ToolSearch (`read_comments`, `reply_comment`, `resolve_comment`, `read_file`, `list_files`, `publish_files`, `edit_version`, `describe_type`).
