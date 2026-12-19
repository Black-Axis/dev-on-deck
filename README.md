# dev-on-deck

Framework-free base UI Components for developers and AI agents. Each Component is plain HTML and CSS, with optional TypeScript for behavior. You copy a Component into your own code and own it from then on.

The **Gallery** is the website where you browse, preview and copy the Components. AI agents read the same Components through `llms.txt`, `llms-full.txt` and a static JSON API.

## Gallery

- Production: https://dev-on-deck-web.vercel.app
- Staging (the `dev` branch, private): https://dev-on-deck-staging.vercel.app

## Develop

Node 24 and pnpm (version pinned in `package.json`).

```sh
pnpm install
pnpm dev     # build the Tokens and run the Gallery locally
pnpm check   # everything CI runs: lint, metadata, build, type check, Playwright + axe
```

First run only: `pnpm exec playwright install chromium`.

## Contributing

Work happens on branches cut from `dev` and merged through pull requests; `main` is production only. See `AGENTS.md` for the workflow, `GLOSSARY.md` for the vocabulary and `docs/adr/` for the decisions.

## License

MIT
