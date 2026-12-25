# Project Architecture

## High-Level Structure

```text
visutiTech/
├── .husky/                     # Git hooks (pre-commit, commit-msg)
├── public/
│   ├── fonts/                  # Local font assets (if needed)
│   ├── icons/                  # Static icons and brand marks
│   └── images/                 # Static imagery optimized via next/image
├── src/
│   ├── app/
│   │   ├── (routes)/           # Route groups for future pages
│   │   ├── api/
│   │   │   └── health/route.ts # Standard JSON health check endpoint
│   │   ├── error.tsx           # Route-level error boundary
│   │   ├── globals.css         # Tailwind v4 imports & semantic design tokens
│   │   ├── layout.tsx          # Root layout, fonts, metadata, providers
│   │   ├── loading.tsx         # Streaming/suspense fallback skeleton
│   │   ├── not-found.tsx       # 404 fallback page
│   │   ├── page.tsx            # Technical foundation overview page
│   │   ├── robots.ts           # Dynamic robots.txt generator
│   │   └── sitemap.ts          # Dynamic sitemap.xml generator
│   ├── components/
│   │   ├── animations/         # Motion, GSAP ScrollTrigger & Lenis components
│   │   ├── layout/             # Container, SiteHeader, SiteFooter
│   │   ├── shared/             # ThemeProvider, ThemeToggle, SectionHeading, Empty/Loading states
│   │   └── ui/                 # shadcn/ui primitives (Radix UI backend)
│   ├── config/
│   │   ├── env.ts              # Zod-validated public & server env helpers
│   │   └── site.ts             # Centralized site metadata & navigation
│   ├── constants/              # App constants, breakpoints, motion timings, section IDs
│   ├── features/               # Domain-driven feature modules (add as needed)
│   ├── hooks/                  # SSR-safe client hooks
│   ├── lib/                    # Shared utilities, GSAP registry, errors, API helpers, Zod schemas
│   ├── services/               # Server-only services (guarded with `server-only`)
│   ├── styles/
│   │   └── motion.css          # Lenis & reduced-motion utility styles
│   └── types/                  # Shared TypeScript interfaces
├── tests/
│   ├── e2e/                    # Playwright browser tests
│   └── unit/                   # Vitest unit & RTL component tests
├── commitlint.config.mjs
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── playwright.config.ts
├── tsconfig.json
└── vitest.config.ts
```

## Architectural Principles

1. **Server Components by default** — Keep data fetching, metadata, layout shells, and static rendering in Server Components. Add `"use client"` strictly at interactive leaf boundaries (forms, dialogs, theme toggle, navigation drawer, animation wrappers).
2. **Feature cohesion** — When adding product capabilities, colocate domain components, hooks, schemas, and server actions under `src/features/<feature-name>/`. Promote code to `src/components/shared/` or `src/lib/` only once reused across multiple features.
3. **Centralized configuration** — Site metadata lives in `src/config/site.ts`, constants in `src/constants/index.ts`, and validated environment access in `src/config/env.ts`.
4. **Uniform API responses** — Route handlers return typed `ApiResponse<T>` envelopes via `src/lib/api-response.ts`, hiding stack traces and internal error details in production.

## Backend Readiness Strategy (Phase 9)

No database, ORM, or auth provider is prematurely installed. When requirements are finalized:

1. **Database & ORM** — Add Prisma + PostgreSQL client singleton under `src/lib/db.ts` (marked `import "server-only"`). Add `DATABASE_URL` to `.env.example` and `serverEnvSchema` in `src/config/env.ts`.
2. **Authentication** — Store secrets strictly in server-only env vars (`AUTH_SECRET`). Use `HttpOnly`, `Secure`, `SameSite=Lax` cookies. Enforce authorization checks inside Server Actions and Route Handlers (never rely solely on client UI or middleware).
3. **Validation** — Reuse Zod schemas from `src/lib/validation.ts` (or feature-level `schemas.ts`) on both client forms and server entrypoints.
4. **Service Layer** — Keep business logic inside `src/services/*.service.ts` guarded by `server-only`, so Route Handlers and Server Actions remain thin transport layers.

## Performance & Security Defaults

- **Next.js 16 Features:** `reactCompiler`, `cacheComponents`, `partialPrefetching`, and Turbopack are enabled by default.
- **Images & Fonts:** AVIF/WebP image formats enabled in `next.config.ts`. `Geist` and `Geist_Mono` loaded via `next/font/google` with `display: "swap"`.
- **Security Headers:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `X-DNS-Prefetch-Control: on`, and restrictive `Permissions-Policy`. `poweredByHeader: false`.
- **Environment Isolation:** Only `NEXT_PUBLIC_*` variables are exposed to client bundles. `getServerEnv()` throws if invoked in the browser.
