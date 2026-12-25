# Environment Setup

## Prerequisites

| Tool        | Required                 | Recommended                                                |
| ----------- | ------------------------ | ---------------------------------------------------------- |
| **Node.js** | `>= 20.9.0` (Next.js 16) | `>= 22.22.2` or `>= 24.15.0` (ESLint 10 / tooling engines) |
| **pnpm**    | `>= 12`                  | `12.30.1` (pinned via `packageManager` field)              |
| **Git**     | `>= 2.30`                | Latest stable                                              |

> **Note:** On machines running Node `22.12.0`, `pnpm install` may print an engine advisory for ESLint 10 / testing sub-dependencies requesting `^22.22.2 || ^24.15.0 || >=26.0.0`. Upgrading Node.js via nvm/nvm-windows to the latest 22.x or 24.x LTS eliminates those advisories.

## Initial Local Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Copy the environment variable template:
   ```powershell
   # Windows PowerShell
   Copy-Item .env.example .env.local
   ```
   ```bash
   # macOS / Linux / Git Bash
   cp .env.example .env.local
   ```
3. (Optional) Install Playwright Chromium browser for end-to-end tests:
   ```bash
   pnpm exec playwright install chromium
   ```
4. Start the development server:
   ```bash
   pnpm run dev
   ```

## Environment Variables

All active variables are documented in `.env.example` and validated with Zod in `src/config/env.ts`.

| Variable               | Scope                     | Default                 | Description                                          |
| ---------------------- | ------------------------- | ----------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_APP_NAME` | Public (browser + server) | `Visuti Tech`           | Display application name                             |
| `NEXT_PUBLIC_APP_URL`  | Public (browser + server) | `http://localhost:3000` | Canonical base URL for metadata, sitemap, and robots |
| `NODE_ENV`             | Server                    | `development`           | Runtime mode (`development` / `test` / `production`) |

## Security Guidelines

- Never commit `.env.local` or any file containing real credentials.
- Never prefix secrets (`DATABASE_URL`, `AUTH_SECRET`, API keys) with `NEXT_PUBLIC_`.
- Always update both `.env.example` and `src/config/env.ts` when introducing a new variable.
