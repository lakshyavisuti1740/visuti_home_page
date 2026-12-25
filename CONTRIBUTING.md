# Contributing

Thank you for contributing to **Visuti Tech**. Follow these standards to keep the codebase clean, reliable, and maintainable.

## Git Hooks & Automated Checks

Husky is installed via the `prepare` script and runs automatically on every commit:

- **`pre-commit`** — Runs `lint-staged` (`eslint --fix` + `prettier --write` on staged JS/TS files, `prettier --write` on staged JSON/CSS/MD/YAML files).
- **`commit-msg`** — Validates commit messages with Commitlint (`@commitlint/config-conventional`).

## Conventional Commit Format

```text
<type>(<optional-scope>): <short imperative summary>
```

Common types:

- `feat`: New feature or capability
- `fix`: Bug fix
- `docs`: Documentation changes only
- `style`: Formatting/whitespace changes with no logic impact
- `refactor`: Code restructuring without behavior change
- `perf`: Performance improvement
- `test`: Adding or updating tests
- `chore`: Maintenance, dependencies, build or CI config

Examples:

- `feat(header): add mobile navigation drawer`
- `fix(motion): guard ScrollTrigger setup against SSR`
- `docs: update environment setup instructions`

## Pull Request Checklist

- [ ] Changes stay strictly scoped to the task.
- [ ] New UI components follow accessible Radix UI + Tailwind semantic token conventions.
- [ ] Animations follow `ANIMATION_GUIDE.md` (no Motion + GSAP conflict on the same element; `prefers-reduced-motion` respected).
- [ ] `pnpm run check` passes (`typecheck`, `lint`, `test`, `build`).
- [ ] Relevant documentation and `.env.example` are updated if configuration changed.
