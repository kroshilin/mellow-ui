# Mellow Design System — Design Document

**Date:** 2026-02-18
**Status:** Approved

## Summary

Mellow is a brand-specific design system built with Lit (Web Components), distributed as a single npm package (`@mellow/ds`), with Storybook for documentation. It serves mixed-framework consumers (React, Vue, Angular, vanilla JS). Design tokens are sourced from Figma via MCP.

## Decisions

| Decision | Choice |
|----------|--------|
| Brand | Mellow |
| Tech | Lit (Web Components) |
| Source of truth | Figma (MCP) |
| Scope | Full component set |
| Distribution | Single npm package (`@mellow/ds`) |
| Docs | Storybook (`@storybook/web-components-vite`) |
| Consumers | Mixed frameworks |
| Approach | Flat library (single package) |

## Token Architecture

Design tokens encode Mellow's visual language as CSS custom properties.

**Pipeline:** Figma (MCP) → JSON tokens (W3C Design Token spec) → CSS custom properties + TypeScript constants

```
tokens/
  colors.json
  typography.json
  spacing.json
  shadows.json
  radii.json
  generated/
    tokens.css       # --mellow-color-primary-500: #...
    tokens.ts        # export const colorPrimary500 = '...'
```

**How it works:**
1. Figma MCP reads design variables (colors, typography, spacing, etc.)
2. Transform into canonical JSON format (W3C Design Token spec)
3. Generate CSS custom properties for runtime use in components
4. Generate TS constants for type-safe token references
5. All components reference tokens via `var(--mellow-*)` — never hardcoded values

**Theming:** Consumers override tokens by re-declaring CSS custom properties on a parent element. CSS cascade handles theming — no JS API needed.

## Component Architecture

**Structure per component:**

```
src/components/button/
  button.ts          # Lit component class
  button.styles.ts   # CSS via Lit's css tagged template
  button.stories.ts  # Storybook stories
  button.test.ts     # Tests
  index.ts           # Public exports
```

**Conventions:**
- Tag prefix: `<mellow-button>`, `<mellow-input>`, etc.
- All components extend `LitElement`
- Styles use token CSS custom properties — never raw values
- Properties use Lit's `@property()` decorator with TypeScript types
- Events use `CustomEvent` with typed detail payloads
- Slots for content projection (light DOM composition)
- Shadow DOM by default for style encapsulation
- WAI-ARIA patterns for accessibility (keyboard nav, ARIA attributes, focus management)

**Component list (initial full set):**

| Category | Components |
|----------|-----------|
| Primitives | Button, Icon, Badge, Tag, Divider |
| Form | Input, Textarea, Select, Checkbox, Radio, Switch, Form Field |
| Layout | Card, Stack, Grid |
| Feedback | Alert, Toast, Spinner, Skeleton, Progress |
| Overlay | Modal/Dialog, Popover, Tooltip, Dropdown |
| Navigation | Tabs, Breadcrumb, Link, Pagination |
| Data | Avatar, Table (basic), Accordion |

## Build, Distribution & Developer Experience

**Toolchain:**

| Tool | Purpose |
|------|---------|
| Vite (library mode) | ESM bundle + individual component entry points |
| TypeScript | Strict mode, declarations emitted |
| @lit/react | Auto-generated React wrappers |
| Storybook (`@storybook/web-components-vite`) | Playground + docs |
| Web Test Runner | Tests in real browsers |
| @open-wc/testing | Test helpers and a11y assertions |

**Package exports:**

```jsonc
{
  "name": "@mellow/ds",
  "exports": {
    ".": "./dist/index.js",
    "./button": "./dist/components/button/index.js",
    "./tokens": "./dist/tokens/tokens.css",
    "./react": "./dist/react/index.js"
  }
}
```

**Dev commands:**
- `npm run dev` — Storybook in dev mode (hot reload)
- `npm run build` — builds the library
- `npm run test` — Web Test Runner
- `npm run tokens` — regenerate tokens from Figma via MCP

## Project Structure

```
@mellow/ds/
  src/
    tokens/
      extract.ts
      transform.ts
      colors.json
      typography.json
      spacing.json
      generated/
        tokens.css
        tokens.ts
    components/
      button/
      input/
      ...
    styles/
      reset.ts
      mixins.ts
    react/
      index.ts
    index.ts
  .storybook/
    main.ts
    preview.ts
  docs/plans/
  dist/
  package.json
  tsconfig.json
  vite.config.ts
  web-test-runner.config.mjs
```

## Explicitly Excluded (YAGNI)

- No i18n/RTL support
- No SSR support
- No visual regression testing
- No changelog automation
