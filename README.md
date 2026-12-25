# Visuti Tech

Enterprise-grade Next.js application foundation built inside the `visutiTech` directory with strict TypeScript, Tailwind CSS v4, accessible Radix UI + shadcn/ui components, an isolated three-tier motion ecosystem (Motion, GSAP + ScrollTrigger, Lenis), automated testing, and Git quality gates.

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, React `19.3.1`, Turbopack, React Compiler)
- **Language:** TypeScript `^5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` + semantic OKLCH design tokens (`src/app/globals.css`)
- **UI Primitives:** `shadcn/ui` (`radix-nova` style) + `radix-ui` + `lucide-react` + `sonner`
- **Forms & Validation:** `react-hook-form` + `@hookform/resolvers` + `zod` (v4)
- **Theming:** `next-themes` (`class` strategy, light/dark/system)
- **Motion Ecosystem:** `motion` (`motion/react`), `gsap` + `@gsap/react`, `lenis`
- **Testing:** Vitest, React Testing Library, Playwright
- **Tooling:** pnpm `12.30.1`, ESLint flat config, Prettier (`prettier-plugin-tailwindcss`), Husky, lint-staged, Commitlint

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure local environment (optional defaults already work)
cp .env.example .env.local

# 3. Start development server
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000). Health endpoint is available at `GET /api/health`.

## Scripts

| Command                 | Description                                           |
| ----------------------- | ----------------------------------------------------- |
| `pnpm run dev`          | Start Next.js development server with Turbopack       |
| `pnpm run build`        | Build production bundle                               |
| `pnpm run start`        | Serve production build locally                        |
| `pnpm run typecheck`    | Run strict TypeScript checking (`tsc --noEmit`)       |
| `pnpm run lint`         | Run ESLint across the repository                      |
| `pnpm run lint:fix`     | Run ESLint with auto-fix                              |
| `pnpm run format`       | Format files with Prettier                            |
| `pnpm run format:check` | Check formatting without modifying files              |
| `pnpm run test`         | Run unit and component tests (Vitest)                 |
| `pnpm run test:watch`   | Run Vitest in watch mode                              |
| `pnpm run test:e2e`     | Run Playwright end-to-end tests                       |
| `pnpm run check`        | Run typecheck, lint, unit tests, and production build |

## Documentation

- [PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md) — Directory layout, RSC boundaries, backend readiness, security
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) — Coding standards, UI patterns, testing, and workflows
- [ANIMATION_GUIDE.md](./ANIMATION_GUIDE.md) — Motion vs GSAP vs Lenis rules and reusable components
- [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) — Node.js, pnpm, environment variables, and Playwright browsers
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Branching, Git hooks, Conventional Commits, and PR checklist
