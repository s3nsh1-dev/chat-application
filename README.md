# Chat Application (pnpm monorepo)

Production-oriented **pnpm** monorepo: separate **client** and **server** apps that communicate via API, plus a **shared** package for types and constants.

## Structure

```
chat-application/
├── apps/
│   ├── client/     # Frontend (Vite + React + TypeScript)
│   └── server/     # Backend API (Node + Express + TypeScript)
├── packages/
│   └── shared/     # Shared types & API contract (@chat-app/shared)
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```

## Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 9 (`corepack enable && corepack prepare pnpm@latest --activate`)

## Commands (from repo root)

| Command           | Description                                |
| ----------------- | ------------------------------------------ |
| `pnpm install`    | Install all workspace dependencies         |
| `pnpm dev`        | Run client + server in dev (via Turbo)     |
| `pnpm build`      | Build all apps and packages (shared first) |
| `pnpm dev:client` | Run only the client dev server             |
| `pnpm dev:server` | Run only the server                        |
| `pnpm lint`       | Lint all workspaces                        |
| `pnpm clean`      | Remove build artifacts and node_modules    |

## Development

1. **Install:** `pnpm install`
2. **Run both:** `pnpm dev`
   - Client: http://localhost:5173 (Vite)
   - Server: http://localhost:3000
   - Vite proxies `/api` to the server.
3. Use `@chat-app/shared` in both client and server for shared types and `API_BASE_PATH`.

## Workspace protocol

Internal dependency:

```json
"@chat-app/shared": "workspace:*"
```

Always use `workspace:*` for in-repo packages so pnpm links the local package.

## Production build

- `pnpm build` builds `packages/shared` first, then `apps/client` and `apps/server`.
- Client output: `apps/client/dist/`
- Server output: `apps/server/dist/` — run with `pnpm --filter server start` or `node apps/server/dist/index.js`.

This qualifies as a **monorepo**: multiple packages in one repo, shared dependency graph, and a single toolchain (pnpm + Turbo).
