---
description: Core coding conventions for the JobPortal React codebase
paths:
  - "src/**/*.{js,jsx}"
---

# Coding Standards

## Language & Components

- No TypeScript — plain JSX only. Do not reference or suggest `.ts`/`.tsx` files.
- Functional components only — no class components.
- Pages use default exports (needed for `React.lazy`); new shared components use named exports.
- Files must match their component name (e.g., `JobCard.jsx` exports `JobCard`).
- Keep components focused — extract reusable pieces into `src/components/`.

## Styling

- Tailwind CSS utility classes exclusively — no inline styles, no CSS modules.
- Mobile-first responsive design using `sm:`, `md:`, `lg:` breakpoints.
- Dark mode: `ThemeContext` controls the theme; style with Tailwind `dark:` variants (configured in `src/index.css`).

## Naming Conventions

- Components: `PascalCase`
- Variables and functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`

## ESLint

- Flat config in `eslint.config.js`.
- `no-unused-vars` ignores names starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`).
