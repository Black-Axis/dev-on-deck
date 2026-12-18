# Handoff: dev-on-deck Gallery design prototype

## Goal of the next session

Keep iterating on the **Gallery website prototype** with the user until they approve it. After approval, link the prototype in a comment on GitHub issue #28. Then, only if asked, extend the prototype to the rest of the website (more pages, states and responsive views).

The Gallery is dev-on-deck's website: Consumers browse, preview and copy Components there, and AI agents read the AI endpoints it serves.

## Where things are

- **Prototype (Design canvas artifact)**: https://claude.ai/artifact/4gpchcyeu5UC8PkyMvHnbi
  - slug `1ddac461-e5af-4a3d-8084-351951787001`. Last version I published: `1797607186-2551`. Always call `get_artifact` or `read_file` first: the user edits the canvas by hand and comments on it.
  - Files: `project/canvas.json` (index), `project/Main.dc.html` (Home page), `project/Component.dc.html` (Button Component page, interactive: Variant, Size, State, Light/Dark and LTR/RTL toggles, plus code tabs).
  - Local source used for publishing: `C:\Users\LastOS\AppData\Local\Temp\claude\s\559472843377\scratchpad\proto\project\`. It may be gone (scratchpad); if so, re-read the files with `read_file` (artifact slug + path) into a new folder before editing.
  - It was made from the account's **Design** artifact type (type slug `bcd2878f-a88d-4094-a616-8e39d8a5fd8a`). Its rules come back from `describe_type`; read `artifact-type/reference/format.md` for the `.dc.html` syntax (`{{holes}}`, `sc-for`, `sc-if`, `DCLogic`).
- **Repo**: `D:\Libraries\dev-on-deck` (GitHub `Black-Axis/dev-on-deck`, git remote named `repo`).
- **Spec**: GitHub issue #1 (Gallery features: "Gallery" under Implementation Decisions; user stories 1–18 and 48–56).
- **Gallery design ticket**: #28 "Gallery design: home page, layout and Component page" (acceptance criteria = scope of the design). Related tickets: #9 (copy UX: code tabs, Requires box, Copy all zip), #10 (AI endpoints), #7 (Tokens and Themes).
- **Vocabulary**: `GLOSSARY.md` in the repo (Consumer, Component, Variant, State, Part, Slot, Status, Draft/Stable, Requirement, Gallery…). Use these terms.
- **Design-relevant ADRs** in `docs/adr/`: 0005 (Variants as data attributes, shown in the code tabs), 0007 (tiered Tokens, OKLCH), 0008 (logical properties, RTL, container queries), 0009 (per-Component version).
- **Gallery code (walking skeleton, plain on purpose)**: PR #27 into `dev`, under `apps/gallery/` (Astro). The design is implemented later in #28, not now.

## Decisions the user made about the design

- Visual direction: a clean developer-tool style (calm, whitespace, strong type), with Inter / Inter Tight and JetBrains Mono for code.
- **Dark is the default Theme.** Prototype palette: page `#0d0f13`, cards and header `#15181e`, panels `#12151a` / `#1b1f27`, lines `#2a2f3a`, text `#eef0f3`, secondary text `#c3c8d2` / `#a3a9b5`, accent `#6d8cff` (text on the accent is `#0d0f13`).
- Logo: must be unique, simple and memorable. The current mark is a lowercase "d" whose round bowl is a switch, with a light knob as the letter's hole. The user hasn't approved it yet.
- Home intro: minimal. Headline, one line, one "Browse components" button. **Nothing on the page may repeat.**
- No release versions in page copy (the heading is just "Components", not "17 components in v1").
- Navbar: Components, Tokens, For AI agents, Changelog, GitHub. Footer: only "dev-on-deck · MIT license", with no links.
- Home sections: header, hero (text + a picture of a stacked "deck" of real Components), Components grid with filter chips (All / Static / Forms / Behavior), the "Built for AI agents" section (`llms.txt`, JSON API), footer.

## Open comment threads (waiting on the user)

1. Logo thread `51b5ab73-e67e-411c-a89e-8569167da386`: is the new "d"-as-a-switch mark OK?
2. Dark default thread `c09cc4cf-f196-42e9-9799-0b763120cec4`: dark default for the Gallery only (my recommendation) or for the Components too? The Components currently follow the system setting (#7). If "too", update #7 and the spec after confirming with the user.
3. Versions thread `14d7721a-1093-4480-965a-6347307cd127`: keep each Component's version and Changelog on Component pages (my recommendation, because of ADR-0009), or remove them?
4. Intro thread `bc0e927f-17ff-4763-b5f7-40b382291881`: the intro was simplified; this thread is waiting for the user to sign off.

Resolve a thread only after the user signs off, or after a quick fix the user named exactly.

## Not yet designed (likely next)

- Mobile and narrow views (sidebar becomes a menu), search results and the empty state, a Draft Component page, a Behavior Component page (Dialog: TS/JS tabs enabled), the Tokens page, and the "For AI agents" page.
- The keyboard focus look and the skip link (both required by #28).

## Working rules from this user

- Never `git commit` or `git push` without an explicit, separate instruction (saved in memory).
- Every new GitHub issue gets: milestone, assignee, issue type, the organization's Priority/Effort/Start/Target fields, label, parent and blocked-by links (saved in memory).
- Write plainly, and explain jargon when asked.
- Prototype changes come through canvas comments. Answer each one in its thread (`reply_comment`), change the canvas source first, and republish with `publish_files` (mode `patch`, current `base_version`).

## Suggested skills

- `mattpocock-skills:prototype`: for further design exploration.
- `mattpocock-skills:grilling`: if the remaining pages need decisions before they're drawn.
- `mattpocock-skills:domain-modeling`: if a new Gallery term or decision comes up (glossary/ADR).
- `dataviz`: only if a page gets charts.
- Load `mcp__claude-artifacts__*` tools via ToolSearch (`read_comments`, `reply_comment`, `resolve_comment`, `read_file`, `list_files`, `publish_files`, `edit_version`, `describe_type`).
