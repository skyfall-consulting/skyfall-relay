# Skyfall Relay

**Coordinate service in motion.**

Service Operations / ServiceTech UI kit for modern SaaS — dispatch boards, work orders, SLA visibility, handoffs, customer context, and field execution. Built as the service-ops vertical of the Skyfall design-system family, on the same primitives as Aegis (healthcare), Bazaar (commerce), Beacon (edtech), and Ledger (fintech).

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Storybook dev server |
| `npm run build` | Build the library for distribution |
| `npm run build-storybook` | Build static Storybook site |
| `npm run chromatic` | Publish stories to Chromatic |
| `npm run typecheck` | Run TypeScript type checking |

## Architecture

```
src/
  tokens/       Design tokens (CSS variables + TypeScript constants)
  components/   Core primitives (shared Skyfall foundation)
  relay/        Relay service-ops components (service requests, dispatch, SLAs, handoffs, field)
  charts/       Chart primitives wrapping recharts
  fixtures/     Mock service-ops data for stories
  utils/        Shared utilities
  types/        Shared TypeScript types
  stories/      Overview, Introduction, Installation, Tokens
```

## Design Principles

1. **Calm, active, operational** — Dashboards that stay legible under load
2. **Scan-friendly** — Strong hierarchy; the eye finds the at-risk job first
3. **Crisp borders, subtle elevation** — Enterprise structure without heavy chrome
4. **State-obvious** — Every card, row, and badge makes its status self-declaring
5. **Field-ready** — Mobile surfaces built for one-handed use on a job site

## Family

Skyfall Relay is part of the Skyfall design-system family. It shares its foundation and primitives with [Skyfall Aegis](https://github.com/skyfall-consulting/skyfall-aegis) (healthcare), [Skyfall Bazaar](https://github.com/skyfall-consulting/skyfall-bazaar) (commerce), Skyfall Beacon (edtech), and Skyfall Ledger (fintech) — wrapped in a service-operations identity.

## License

MIT
