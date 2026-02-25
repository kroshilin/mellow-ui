# @mellow.io/ds

Mellow Design System — a library of 32 UI components built with [Lit 3](https://lit.dev/) Web Components. Works with any framework or no framework at all.

## Installation

```bash
npm install @mellow.io/ds
```

## Quick Start

### HTML / Vanilla JS

Import the components you need. Each import auto-registers the custom element.

```html
<script type="module">
  import '@mellow.io/ds/button'
  import '@mellow.io/ds/input'
</script>

<mellow-button variant="primary" size="md">Save</mellow-button>
<mellow-input label="Email" placeholder="you@example.com"></mellow-input>
```

### React

React wrappers handle property binding and event mapping via `@lit/react`.

```tsx
import { MellowButtonReact, MellowInputReact } from '@mellow.io/ds/react'

function App() {
  return (
    <>
      <MellowButtonReact variant="primary" size="md">
        Save
      </MellowButtonReact>
      <MellowInputReact
        label="Email"
        placeholder="you@example.com"
        onMellowChange={(e) => console.log(e.detail.value)}
      />
    </>
  )
}
```

### Import Strategies

```ts
// Full bundle — registers all 32 components at once
import '@mellow.io/ds'

// Per-component (tree-shakeable, recommended)
import '@mellow.io/ds/button'
import '@mellow.io/ds/tabs'

// React wrappers
import { MellowButtonReact } from '@mellow.io/ds/react'

// TypeScript types only
import type { ButtonVariant, ButtonSize } from '@mellow.io/ds/button'

// Design tokens as CSS
import '@mellow.io/ds/tokens'
```

## Components

### Forms

| Component | Tag | Description |
|---|---|---|
| [Button](docs/components.md#button) | `<mellow-button>` | Primary, secondary, brand, link variants with loading state |
| [Input](docs/components.md#input) | `<mellow-input>` | Text input with label, error, helper, clearable, icon slots |
| [Textarea](docs/components.md#textarea) | `<mellow-textarea>` | Multi-line input with character count |
| [Checkbox](docs/components.md#checkbox) | `<mellow-checkbox>` | Checkbox with indeterminate state |
| [Radio](docs/components.md#radio) | `<mellow-radio>` | Radio button (use inside `<mellow-radio-group>`) |
| [Switch](docs/components.md#switch) | `<mellow-switch>` | Toggle switch |
| [Select](docs/components.md#select) | `<mellow-select>` | Dropdown select with searchable option |
| [Form Field](docs/components.md#form-field) | `<mellow-form-field>` | Wrapper providing label, error, hint for any input |
| [Datepicker](docs/components.md#datepicker) | `<mellow-datepicker>` | Calendar with single/range selection, presets, min/max |

### Primitives

| Component | Tag | Description |
|---|---|---|
| [Badge](docs/components.md#badge) | `<mellow-badge>` | Status badge with 7 semantic variants |
| [Tag](docs/components.md#tag) | `<mellow-tag>` | Selectable/removable chip |
| [Icon](docs/components.md#icon) | `<mellow-icon>` | SVG icon with registry system |
| [Divider](docs/components.md#divider) | `<mellow-divider>` | Horizontal/vertical separator |

### Layout

| Component | Tag | Description |
|---|---|---|
| [Card](docs/components.md#card) | `<mellow-card>` | Content container with header, icon, actions |
| [Stack](docs/components.md#stack) | `<mellow-stack>` | Flex layout (row/column) |
| [Grid](docs/components.md#grid) | `<mellow-grid>` | CSS grid layout |

### Feedback

| Component | Tag | Description |
|---|---|---|
| [Alert](docs/components.md#alert) | `<mellow-alert>` | Inline notification with 5 variants |
| [Toast](docs/components.md#toast) | `<mellow-toast>` | Floating notification with auto-dismiss |
| [Spinner](docs/components.md#spinner) | `<mellow-spinner>` | Loading spinner |
| [Skeleton](docs/components.md#skeleton) | `<mellow-skeleton>` | Content placeholder |
| [Progress](docs/components.md#progress) | `<mellow-progress>` | Progress bar |
| [Stepper](docs/components.md#stepper) | `<mellow-stepper>` | Segmented step indicator |

### Overlay

| Component | Tag | Description |
|---|---|---|
| [Dialog](docs/components.md#dialog) | `<mellow-dialog>` | Modal dialog |
| [Tooltip](docs/components.md#tooltip) | `<mellow-tooltip>` | Hover/focus tooltip with subtitle |
| [Popover](docs/components.md#popover) | `<mellow-popover>` | Click/hover popover |
| [Dropdown](docs/components.md#dropdown) | `<mellow-dropdown>` | Dropdown menu with search |

### Navigation

| Component | Tag | Description |
|---|---|---|
| [Tabs](docs/components.md#tabs) | `<mellow-tabs>` | Segmented tab navigation |
| [Breadcrumb](docs/components.md#breadcrumb) | `<mellow-breadcrumb>` | Breadcrumb trail |
| [Pagination](docs/components.md#pagination) | `<mellow-pagination>` | Page navigation |
| [Link](docs/components.md#link) | `<mellow-link>` | Styled anchor |

### Data

| Component | Tag | Description |
|---|---|---|
| [Table](docs/components.md#table) | `<mellow-table>` | Data table with sorting, pagination, selection |
| [Avatar](docs/components.md#avatar) | `<mellow-avatar>` | User avatar (image, initials, fallback) |
| [Accordion](docs/components.md#accordion) | `<mellow-accordion>` | Collapsible sections |

## Theming

All visual values are exposed as CSS custom properties with sensible defaults. Override them at any scope.

```css
/* Global theme override */
:root {
  --mellow-colors-primary-mellow-orange: #ff6f23;
  --mellow-text-primary: #232222;
  --mellow-text-secondary: #8a8686;
  --mellow-typography-font-family-body: 'Suisse Int\'l', system-ui, sans-serif;
  --mellow-space-5: 20px;
  --mellow-radius-2: 8px;
}

/* Per-component override */
mellow-button {
  --mellow-button-primary-default: #1a1a2e;
  --mellow-button-primary-hovered: #16213e;
}
```

### Token Categories

| Prefix | Purpose | Examples |
|---|---|---|
| `--mellow-colors-*` | Color palette | `--mellow-colors-primary-mellow-orange` |
| `--mellow-text-*` | Text colors | `--mellow-text-primary`, `--mellow-text-brand` |
| `--mellow-bg-*` | Background colors | `--mellow-bg-surface-primary` |
| `--mellow-button-*` | Button-specific colors | `--mellow-button-primary-default` |
| `--mellow-space-*` | Spacing scale | `--mellow-space-1` (4px) through `--mellow-space-6` (24px) |
| `--mellow-radius-*` | Border radius | `--mellow-radius-1` (4px) through `--mellow-radius-full` (9999px) |
| `--mellow-font-size-*` | Font sizes | `--mellow-font-size-12` through `--mellow-font-size-18` |
| `--mellow-line-height-*` | Line heights | `--mellow-line-height-14` through `--mellow-line-height-24` |
| `--mellow-font-weight-*` | Font weights | `--mellow-font-weight-regular` (400), `--mellow-font-weight-medium` (500) |
| `--mellow-typography-font-family-*` | Font families | `--mellow-typography-font-family-body` |

## Events

All custom events use the `mellow-` prefix, bubble, and are composed (cross shadow DOM boundaries).

```ts
// Vanilla JS
document.querySelector('mellow-input')
  .addEventListener('mellow-change', (e) => {
    console.log(e.detail.value)
  })

// React (via wrappers)
<MellowInputReact onMellowChange={(e) => console.log(e.detail.value)} />
```

| Event | Components | Detail |
|---|---|---|
| `mellow-change` | input, textarea, checkbox, radio-group, select, switch, datepicker | `{ value }` or `{ checked }` |
| `mellow-input` | input, textarea | `{ value }` |
| `mellow-select` | dropdown, tag, datepicker | `{ value }` or `{ selected }` |
| `mellow-dismiss` | alert, toast | — |
| `mellow-close` | dialog | — |
| `mellow-toggle` | accordion-item, popover | `{ open }` |
| `mellow-sort` | table | `{ column, direction }` |
| `mellow-page-change` | pagination, table | `{ page }` |
| `mellow-tab-change` | tabs | `{ index }` |
| `mellow-remove` | tag | — |
| `mellow-search` | dropdown | `{ query }` |
| `mellow-page-size-change` | table | `{ pageSize }` |

## Browser Support

Works in all browsers that support Web Components (Custom Elements v1 + Shadow DOM):
- Chrome / Edge 67+
- Firefox 63+
- Safari 13.1+

## API Reference

See [docs/components.md](docs/components.md) for the full API of every component — properties, slots, events, and types.

## Development

```bash
npm install           # Install dependencies
npm run dev           # Start Storybook on :6006
npm test              # Run 497 tests
npm run build         # Vite build + type declarations
npm run typecheck     # TypeScript check
```

## License

UNLICENSED
