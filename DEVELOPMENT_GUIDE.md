# Development Guide

## Conventions

- **TypeScript:** `strict: true` is enforced. Avoid `any`; prefer explicit domain types, discriminated unions, and Zod inference (`z.infer<typeof schema>`).
- **Path Aliases:** Use `@/*` for imports under `src/` (e.g., `import { cn } from "@/lib/utils"`).
- **File Naming:** `kebab-case.tsx` for components and modules; `PascalCase` for React components and TypeScript types; `camelCase` for functions, hooks (`use-*.ts`), and variables.
- **Styling:** Use Tailwind CSS utility classes with semantic CSS variables (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`) so light and dark themes work automatically.
- **Formatting:** Prettier formats code on commit via `lint-staged` and sorts Tailwind classes automatically (`prettier-plugin-tailwindcss`).

## Adding UI Components

This project uses `shadcn/ui` v4 configured with the `radix-nova` preset (`radix-ui` primitives + `lucide-react` icons).

```bash
pnpm dlx shadcn@latest add <component-name>
```

Already installed primitives:
`badge`, `button`, `card`, `dialog`, `dropdown-menu`, `input`, `label`, `navigation-menu`, `separator`, `sheet`, `skeleton`, `sonner`, `textarea`.

## Forms & Validation

- Define Zod schemas once in `src/lib/validation.ts` (or a feature's `schema.ts`).
- Wire schemas into React Hook Form via `zodResolver(schema)` from `@hookform/resolvers/zod`.
- Always re-validate payloads on the server inside Server Actions or Route Handlers.
- Use `aria-invalid` and inline error messages for accessible form feedback.

## Testing Strategy

### Unit & Component Tests (Vitest + React Testing Library)

Place tests under `tests/unit/` or colocated as `*.test.ts(x)` inside `src/`.

```bash
pnpm run test
pnpm run test:watch
```

### End-to-End Tests (Playwright)

Place browser specs under `tests/e2e/`. Install Chromium once if not already present:

```bash
pnpm exec playwright install chromium
pnpm run test:e2e
```

Playwright automatically launches the dev server on `http://127.0.0.1:3000` (or reuses an active server locally).

## Code Quality Checks

Run the full verification pipeline before opening a PR:

```bash
pnpm run check
```

This runs `typecheck`, `lint`, `test`, and `build` sequentially.
