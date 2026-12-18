# Components are copied into the consumer's project, not installed as a dependency

dev-on-deck ships component source that consumers copy into their own project and then own, the model used by shadcn/ui, rather than a package they import and update. We chose this because "ready templates" means editable code: copied code can be changed freely without override battles, and an AI agent can be handed plain source text. The cost is that there is no `npm update` path, which is why every component carries its own version (ADR-0009).

## Considered Options

- **Installable npm package** (Bootstrap and Shoelace model): rejected for v1. Customizing means overriding our styles, and every consumer is tied to our release cycle. An npm package, a CLI and an MCP server are planned for later and will distribute the same source; they don't change this decision.
