# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**@mellow/ds** — Mellow Design System built with Lit 3 Web Components. Includes Figma-sourced design tokens, 32 components, Storybook 10 stories, Web Test Runner tests, and React wrappers via `@lit/react`.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Storybook dev server on port 6006
npm run build        # Vite library build + TypeScript declarations
npm test             # Run all tests (Web Test Runner + Playwright/Chromium)
npm run test:watch   # Run tests in watch mode
npm run lint         # ESLint
npm run typecheck    # TypeScript type checking (no emit)
npm run tokens       # Re-extract and transform design tokens from Figma
```

## Architecture

```
src/
├── tokens/              # Design tokens (extracted from Figma)
│   ├── extract.ts       # Figma API extraction script
│   ├── transform.ts     # Token transformation logic
│   ├── transform-cli.ts # CLI wrapper for transform
│   └── generated/       # Generated CSS custom properties
├── styles/              # Shared styles (reset, mixins)
├── components/          # 32 Lit web components
│   ├── <name>/
│   │   ├── <name>.styles.ts   # CSS via Lit css`` tagged template
│   │   ├── <name>.ts          # LitElement component class
│   │   ├── index.ts           # Barrel export
│   │   ├── <name>.test.ts     # Tests (@open-wc/testing)
│   │   └── <name>.stories.ts  # Storybook stories
│   └── ...
├── react/               # React wrappers (@lit/react createComponent)
│   └── index.ts
└── index.ts             # Master barrel export
```

### Components (32)

**Forms**: button, input, textarea, checkbox, radio (+ radio-group), switch, select (+ option), form-field, datepicker
**Primitives**: icon, badge, tag, divider
**Layout**: card, stack, grid
**Feedback**: alert, toast, spinner, skeleton, progress
**Overlay**: dialog, popover, tooltip, dropdown (+ dropdown-item)
**Navigation**: tabs (+ tab, tab-panel), breadcrumb (+ breadcrumb-item), link, pagination
**Data**: avatar, table, accordion (+ accordion-item)

## Key Patterns

- **Lit 3** with decorators: `@customElement`, `@property`, `@state`, `@query`
- **TypeScript** strict mode, `experimentalDecorators: true`, `useDefineForClassFields: false`
- **Shadow DOM** for style encapsulation; CSS custom properties for theming
- **Pure ARIA** for custom controls (checkbox, radio, switch) — no hidden native inputs
- **Design tokens** as CSS custom properties: `--mellow-color-*`, `--mellow-spacing-*`, `--mellow-radius-*`
- **Vite** library mode with `preserveModules: true`, Lit externalized
- **Tests**: `describe`/`it` are mocha globals (NOT imported); use `fixture`, `expect` from `@open-wc/testing`
- **React wrappers**: `createComponent` from `@lit/react` with `EventName` typed custom events
- **WCAG AA**: Use `#767676` (not `#8a8686`) for secondary text — meets 4.5:1 contrast on white

## Exports

- `@mellow/ds` — All components
- `@mellow/ds/react` — React wrappers
- `@mellow/ds/tokens` — CSS design tokens
- `@mellow/ds/<component>` — Individual components (tree-shakeable)
