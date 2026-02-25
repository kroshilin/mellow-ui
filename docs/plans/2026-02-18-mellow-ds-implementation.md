# Mellow Design System Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build the Mellow brand design system as a Lit-based Web Components library with Figma-sourced tokens, Storybook docs, and React wrappers.

**Architecture:** Single flat npm package (`@mellow/ds`) using Lit 3 for Web Components. Design tokens extracted from Figma via MCP, transformed into CSS custom properties. Components use Shadow DOM with slot-based composition. Storybook 10 for documentation. Web Test Runner for browser-based testing.

**Tech Stack:** Lit 3.3, TypeScript (strict), Vite (library mode), Storybook 10 (`@storybook/web-components-vite`), `@web/test-runner`, `@open-wc/testing`, `@lit/react`

**Design doc:** `docs/plans/2026-02-18-mellow-design-system-design.md`

---

## Figma File Structure

The Mellow design system is spread across **7 Figma files**. Tokens are distributed across files. Open each file in Figma desktop when working on its components.

| Figma File | Components | Token Extraction Order |
|------------|-----------|----------------------|
| **Primitives** | Button, Icon, Badge, Tag, Divider | 1st — foundational tokens (colors, typography, spacing, radii, shadows) |
| **Forms** | Input, Textarea, Select, Checkbox, Radio, Switch, Form Field | 2nd — form-specific tokens (focus ring, input heights, etc.) |
| **Layout** | Card, Stack, Grid | 3rd |
| **Feedback** | Alert, Toast, Spinner, Skeleton, Progress | 4th |
| **Overlay** | Dialog, Popover, Tooltip, Dropdown | 5th |
| **Navigation** | Tabs, Breadcrumb, Link, Pagination | 6th |
| **Data** | Avatar, Table, Accordion | 7th |

**Workflow per file group:**
1. Open the Figma file in desktop
2. Extract tokens via `get_variable_defs` MCP call — merge into existing token JSON files
3. Re-run `npm run tokens` to regenerate CSS/TS
4. Use `get_design_context` and `get_screenshot` MCP calls to reference actual designs while implementing components
5. Build components in TDD cycle, add stories, add React wrappers
6. Commit the group

---

## Phase 1: Project Scaffolding

### Task 1: Initialize git and configure .gitignore

**Files:**
- Create: `.gitignore`

**Step 1: Initialize git repo**

Run: `git init`

**Step 2: Create .gitignore**

```gitignore
node_modules/
dist/
.DS_Store
*.local
storybook-static/
coverage/
src/tokens/generated/
```

**Step 3: Commit**

```bash
git add .gitignore
git commit -m "chore: initialize git repo"
```

---

### Task 2: Set up package.json with dependencies

**Files:**
- Modify: `package.json`

**Step 1: Rewrite package.json**

```json
{
  "name": "@mellow/ds",
  "version": "0.1.0",
  "description": "Mellow Design System — Web Components built with Lit",
  "type": "module",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    },
    "./tokens": "./dist/tokens/generated/tokens.css",
    "./react": {
      "types": "./dist/react/index.d.ts",
      "default": "./dist/react/index.js"
    }
  },
  "files": [
    "dist",
    "!dist/**/*.test.*",
    "!dist/**/*.stories.*"
  ],
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "vite build && tsc --emitDeclarationOnly",
    "build:storybook": "storybook build",
    "test": "web-test-runner",
    "test:watch": "web-test-runner --watch",
    "lint": "eslint src/",
    "typecheck": "tsc --noEmit",
    "tokens": "tsx src/tokens/extract.ts && tsx src/tokens/transform.ts"
  },
  "keywords": ["design-system", "web-components", "lit", "mellow"],
  "license": "UNLICENSED"
}
```

**Step 2: Install production dependencies**

Run: `npm install lit @lit/react`

**Step 3: Install dev dependencies**

Run: `npm install -D typescript vite @storybook/web-components-vite storybook @web/test-runner @open-wc/testing @esm-bundle/chai tsx eslint`

**Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: configure package.json and install dependencies"
```

---

### Task 3: Configure TypeScript

**Files:**
- Create: `tsconfig.json`

**Step 1: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2021",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2021", "DOM", "DOM.Iterable"],
    "strict": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "dist",
    "rootDir": "src",
    "esModuleInterop": true,
    "forceConsistentCasingInImports": true,
    "skipLibCheck": true,
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "isolatedModules": true
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.test.ts", "src/**/*.stories.ts"]
}
```

Note: `useDefineForClassFields: false` is required for Lit's `@property()` decorator to work correctly with TypeScript.

**Step 2: Run typecheck to verify config**

Run: `npx tsc --noEmit`
Expected: No errors (no source files yet, should exit cleanly)

**Step 3: Commit**

```bash
git add tsconfig.json
git commit -m "chore: configure TypeScript with Lit-compatible settings"
```

---

### Task 4: Configure Vite for library mode

**Files:**
- Create: `vite.config.ts`

**Step 1: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^lit/, /^@lit/],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
    outDir: 'dist',
    sourcemap: true,
  },
})
```

Note: `preserveModules: true` enables tree-shaking and per-component imports. Lit is externalized so consumers provide their own copy.

**Step 2: Create minimal src/index.ts so build doesn't fail**

```typescript
// Barrel export — components will be added here
export {}
```

**Step 3: Verify build works**

Run: `npx vite build`
Expected: Build succeeds, `dist/` created with `index.js`

**Step 4: Commit**

```bash
git add vite.config.ts src/index.ts
git commit -m "chore: configure Vite library mode build"
```

---

### Task 5: Configure Web Test Runner

**Files:**
- Create: `web-test-runner.config.mjs`

**Step 1: Create web-test-runner.config.mjs**

```javascript
import { playwrightLauncher } from '@web/test-runner-playwright'

export default {
  files: 'src/**/*.test.ts',
  nodeResolve: true,
  plugins: [
    // esbuild plugin for TypeScript support
    {
      name: 'esbuild-ts',
      async transform(context) {
        if (context.path.endsWith('.ts')) {
          const { transform } = await import('esbuild')
          const result = await transform(context.body, {
            loader: 'ts',
            sourcemap: 'inline',
          })
          return { body: result.code, headers: { 'content-type': 'application/javascript' } }
        }
      },
    },
  ],
  browsers: [playwrightLauncher({ product: 'chromium' })],
  coverageConfig: {
    report: true,
    reportDir: 'coverage',
    threshold: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
}
```

**Step 2: Install playwright browser launcher**

Run: `npm install -D @web/test-runner-playwright esbuild`

**Step 3: Commit**

```bash
git add web-test-runner.config.mjs package.json package-lock.json
git commit -m "chore: configure Web Test Runner with Playwright"
```

---

### Task 6: Configure Storybook

**Files:**
- Create: `.storybook/main.ts`
- Create: `.storybook/preview.ts`

**Step 1: Create .storybook/main.ts**

```typescript
import type { StorybookConfig } from '@storybook/web-components-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.ts'],
  framework: {
    name: '@storybook/web-components-vite',
    options: {},
  },
  docs: {},
}

export default config
```

**Step 2: Create .storybook/preview.ts**

```typescript
import type { Preview } from '@storybook/web-components'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
```

**Step 3: Verify Storybook starts**

Run: `npx storybook dev -p 6006 --no-open`
Expected: Storybook starts on port 6006 (no stories yet, but no crash). Kill with Ctrl+C.

**Step 4: Commit**

```bash
git add .storybook/
git commit -m "chore: configure Storybook for Web Components"
```

---

## Phase 2: Design Tokens

### Task 7: Extract design tokens from Figma

**Files:**
- Create: `src/tokens/extract.ts`

This task uses Figma MCP (`get_variable_defs`) to read all design variables and write them to JSON files.

**Step 1: Read Figma variables via MCP**

Use `mcp__plugin_figma_figma-desktop__get_variable_defs` (no nodeId — reads all variables from the currently open file).

Inspect the output. It will contain color, typography, spacing, shadow, and radius variables.

**Step 2: Create src/tokens/extract.ts**

Write a script that takes the Figma MCP output and writes structured JSON files:

```typescript
import { writeFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Token types — populate from Figma MCP output
interface TokenFile {
  readonly name: string
  readonly tokens: ReadonlyArray<{ readonly name: string; readonly value: string }>
}

function writeTokenFile(file: TokenFile): void {
  const path = resolve(__dirname, `${file.name}.json`)
  const data = Object.fromEntries(file.tokens.map(t => [t.name, t.value]))
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
}

// This function will be populated with actual Figma data
// For now, create placeholder structure
function extract(): void {
  mkdirSync(resolve(__dirname, 'generated'), { recursive: true })

  // TODO: Populate from Figma MCP output
  const colors: TokenFile = { name: 'colors', tokens: [] }
  const typography: TokenFile = { name: 'typography', tokens: [] }
  const spacing: TokenFile = { name: 'spacing', tokens: [] }
  const shadows: TokenFile = { name: 'shadows', tokens: [] }
  const radii: TokenFile = { name: 'radii', tokens: [] }

  for (const file of [colors, typography, spacing, shadows, radii]) {
    writeTokenFile(file)
  }
}

extract()
```

**Important:** The actual token values will come from the Figma MCP call. The engineer should:
1. Call `get_variable_defs` on the Figma file
2. Map the variable names/values into the `TokenFile` structure
3. Re-run the script to generate JSON files

**Step 3: Commit**

```bash
git add src/tokens/extract.ts
git commit -m "feat: add Figma token extraction script"
```

---

### Task 8: Build token transformation pipeline

**Files:**
- Create: `src/tokens/transform.ts`

**Step 1: Write the failing test**

Create: `src/tokens/transform.test.ts`

```typescript
import { describe, it, expect } from '@open-wc/testing'
import { tokensToCSS, tokensToTS } from './transform.js'

describe('tokensToCSS', () => {
  it('converts color tokens to CSS custom properties', () => {
    const tokens = { 'primary-500': '#6366f1' }
    const result = tokensToCSS('color', tokens)
    expect(result).to.include('--mellow-color-primary-500: #6366f1;')
  })

  it('wraps properties in :root selector', () => {
    const tokens = { 'sm': '0.5rem' }
    const result = tokensToCSS('spacing', tokens)
    expect(result).to.include(':root {')
  })
})

describe('tokensToTS', () => {
  it('converts tokens to typed constants', () => {
    const tokens = { 'primary-500': '#6366f1' }
    const result = tokensToTS('color', tokens)
    expect(result).to.include("export const colorPrimary500 = '--mellow-color-primary-500'")
  })
})
```

**Step 2: Run test to verify it fails**

Run: `npx web-test-runner src/tokens/transform.test.ts --node-resolve`
Expected: FAIL — module not found

**Step 3: Write transform.ts**

```typescript
import { readFileSync, writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

function kebabToCamel(str: string): string {
  return str.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())
}

export function tokensToCSS(
  category: string,
  tokens: Readonly<Record<string, string>>,
): string {
  const properties = Object.entries(tokens)
    .map(([name, value]) => `  --mellow-${category}-${name}: ${value};`)
    .join('\n')
  return `:root {\n${properties}\n}\n`
}

export function tokensToTS(
  category: string,
  tokens: Readonly<Record<string, string>>,
): string {
  const lines = Object.keys(tokens)
    .map(name => {
      const constName = kebabToCamel(`${category}-${name}`)
      const varName = `--mellow-${category}-${name}`
      return `export const ${constName} = '${varName}' as const`
    })
    .join('\n')
  return lines + '\n'
}

function transform(): void {
  const categories = ['colors', 'typography', 'spacing', 'shadows', 'radii']
  const cssChunks: string[] = []
  const tsChunks: string[] = []

  for (const category of categories) {
    const filePath = resolve(__dirname, `${category}.json`)
    try {
      const raw = readFileSync(filePath, 'utf-8')
      const tokens = JSON.parse(raw) as Record<string, string>
      cssChunks.push(tokensToCSS(category, tokens))
      tsChunks.push(tokensToTS(category, tokens))
    } catch {
      // Skip missing token files
    }
  }

  writeFileSync(resolve(__dirname, 'generated/tokens.css'), cssChunks.join('\n'))
  writeFileSync(resolve(__dirname, 'generated/tokens.ts'), tsChunks.join('\n'))
}

// Run if executed directly
const isMain = process.argv[1]?.includes('transform')
if (isMain) {
  transform()
}
```

**Step 4: Run test to verify it passes**

Run: `npx web-test-runner src/tokens/transform.test.ts --node-resolve`
Expected: PASS

**Step 5: Commit**

```bash
git add src/tokens/transform.ts src/tokens/transform.test.ts
git commit -m "feat: add token transformation pipeline (JSON → CSS + TS)"
```

---

### Task 9: Extract tokens from Primitives Figma file

The Mellow design system spans 7 Figma files. Start with **Primitives** — it contains the foundational tokens. Remaining files' tokens will be extracted incrementally as their component groups are built (see Phase 6 preamble).

**Step 1: Open the Primitives Figma file in Figma desktop**

Ask the user to open the Primitives file and confirm it's selected.

**Step 2: Read variables from Figma**

Call `mcp__plugin_figma_figma-desktop__get_variable_defs` with `clientLanguages: "typescript"`, `clientFrameworks: "lit"`.

**Step 3: Populate extract.ts with actual token data**

Map the Figma variable output into the `TokenFile` arrays in `extract.ts`. Group by category (colors, typography, spacing, shadows, radii).

**Step 4: Run extraction and transformation**

Run: `npx tsx src/tokens/extract.ts && npx tsx src/tokens/transform.ts`
Expected: Creates JSON files in `src/tokens/` and generated files in `src/tokens/generated/`

**Step 5: Verify generated files**

Read `src/tokens/generated/tokens.css` — should contain `--mellow-*` custom properties.
Read `src/tokens/generated/tokens.ts` — should contain typed exports.

**Step 6: Commit**

```bash
git add src/tokens/
git commit -m "feat: extract foundational design tokens from Figma Primitives"
```

---

## Phase 3: Foundation Styles

### Task 10: Create shared styles (reset + mixins)

**Files:**
- Create: `src/styles/reset.ts`
- Create: `src/styles/mixins.ts`

**Step 1: Create reset.ts**

Minimal CSS reset applied inside Shadow DOM of every component:

```typescript
import { css } from 'lit'

export const resetStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :host {
    display: inline-block;
    font-family: var(--mellow-typography-font-family, system-ui, sans-serif);
  }

  :host([hidden]) {
    display: none !important;
  }
`
```

**Step 2: Create mixins.ts**

Reusable CSS snippets for components:

```typescript
import { css } from 'lit'

export const focusRingStyles = css`
  :host(:focus-visible) {
    outline: 2px solid var(--mellow-color-primary-500, #6366f1);
    outline-offset: 2px;
  }
`

export const truncateStyles = css`
  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

export const srOnlyStyles = css`
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
`
```

**Step 3: Commit**

```bash
git add src/styles/
git commit -m "feat: add shared reset and mixin styles"
```

---

## Phase 4: First Component — Button (Full TDD Cycle)

### Task 11: Write Button component test

**Files:**
- Create: `src/components/button/button.test.ts`

**Step 1: Write the failing test**

```typescript
import { html, fixture, expect } from '@open-wc/testing'
import type { MellowButton } from './button.js'
import './button.js'

describe('mellow-button', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Click me</mellow-button>`)
    expect(el).to.exist
    expect(el.variant).to.equal('primary')
    expect(el.size).to.equal('md')
    expect(el.disabled).to.equal(false)
  })

  it('renders slotted content', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Hello</mellow-button>`)
    const button = el.shadowRoot!.querySelector('button')!
    expect(button).to.exist
  })

  it('reflects variant attribute', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button variant="secondary">Test</mellow-button>`)
    expect(el.variant).to.equal('secondary')
  })

  it('reflects size attribute', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button size="lg">Test</mellow-button>`)
    expect(el.size).to.equal('lg')
  })

  it('disables the native button when disabled', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button disabled>Test</mellow-button>`)
    const button = el.shadowRoot!.querySelector('button')!
    expect(button.disabled).to.be.true
  })

  it('does not emit click when disabled', async () => {
    let clicked = false
    const el = await fixture<MellowButton>(
      html`<mellow-button disabled @click=${() => { clicked = true }}>Test</mellow-button>`
    )
    el.click()
    expect(clicked).to.be.false
  })

  it('is accessible', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Accessible</mellow-button>`)
    await expect(el).to.be.accessible()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `npx web-test-runner src/components/button/button.test.ts --node-resolve`
Expected: FAIL — module `./button.js` not found

---

### Task 12: Implement Button component

**Files:**
- Create: `src/components/button/button.styles.ts`
- Create: `src/components/button/button.ts`
- Create: `src/components/button/index.ts`

**Step 1: Create button.styles.ts**

```typescript
import { css } from 'lit'

export const buttonStyles = css`
  :host {
    display: inline-block;
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--mellow-spacing-xs, 0.25rem);
    border: none;
    border-radius: var(--mellow-radii-md, 0.375rem);
    cursor: pointer;
    font-family: inherit;
    font-weight: 500;
    line-height: 1;
    transition: background-color 150ms ease, box-shadow 150ms ease;
  }

  button:focus-visible {
    outline: 2px solid var(--mellow-color-primary-500, #6366f1);
    outline-offset: 2px;
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Variants */
  :host([variant='primary']) button,
  button {
    background-color: var(--mellow-color-primary-500, #6366f1);
    color: var(--mellow-color-white, #ffffff);
  }
  :host([variant='primary']) button:hover:not(:disabled),
  button:hover:not(:disabled) {
    background-color: var(--mellow-color-primary-600, #4f46e5);
  }

  :host([variant='secondary']) button {
    background-color: var(--mellow-color-secondary-500, #64748b);
    color: var(--mellow-color-white, #ffffff);
  }
  :host([variant='secondary']) button:hover:not(:disabled) {
    background-color: var(--mellow-color-secondary-600, #475569);
  }

  :host([variant='outline']) button {
    background-color: transparent;
    color: var(--mellow-color-primary-500, #6366f1);
    border: 1px solid var(--mellow-color-primary-500, #6366f1);
  }
  :host([variant='outline']) button:hover:not(:disabled) {
    background-color: var(--mellow-color-primary-50, #eef2ff);
  }

  :host([variant='ghost']) button {
    background-color: transparent;
    color: var(--mellow-color-primary-500, #6366f1);
  }
  :host([variant='ghost']) button:hover:not(:disabled) {
    background-color: var(--mellow-color-primary-50, #eef2ff);
  }

  /* Sizes */
  :host([size='sm']) button {
    padding: var(--mellow-spacing-xs, 0.25rem) var(--mellow-spacing-sm, 0.5rem);
    font-size: var(--mellow-typography-font-size-sm, 0.875rem);
  }

  button,
  :host([size='md']) button {
    padding: var(--mellow-spacing-sm, 0.5rem) var(--mellow-spacing-md, 1rem);
    font-size: var(--mellow-typography-font-size-md, 1rem);
  }

  :host([size='lg']) button {
    padding: var(--mellow-spacing-md, 1rem) var(--mellow-spacing-lg, 1.5rem);
    font-size: var(--mellow-typography-font-size-lg, 1.125rem);
  }
`
```

**Step 2: Create button.ts**

```typescript
import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { buttonStyles } from './button.styles.js'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

@customElement('mellow-button')
export class MellowButton extends LitElement {
  static override styles = [buttonStyles]

  @property({ reflect: true })
  variant: ButtonVariant = 'primary'

  @property({ reflect: true })
  size: ButtonSize = 'md'

  @property({ type: Boolean, reflect: true })
  disabled = false

  override render() {
    return html`
      <button
        ?disabled=${this.disabled}
        part="button"
      >
        <slot></slot>
      </button>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-button': MellowButton
  }
}
```

**Step 3: Create index.ts**

```typescript
export { MellowButton } from './button.js'
export type { ButtonVariant, ButtonSize } from './button.js'
```

**Step 4: Run tests to verify they pass**

Run: `npx web-test-runner src/components/button/button.test.ts --node-resolve`
Expected: All 7 tests PASS

**Step 5: Update barrel export**

Update `src/index.ts`:

```typescript
export * from './components/button/index.js'
```

**Step 6: Commit**

```bash
git add src/components/button/ src/index.ts
git commit -m "feat: implement mellow-button component with variants, sizes, a11y"
```

---

### Task 13: Add Button Storybook stories

**Files:**
- Create: `src/components/button/button.stories.ts`

**Step 1: Create button.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './button.js'

const meta: Meta = {
  title: 'Components/Button',
  component: 'mellow-button',
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
}

export default meta

type Story = StoryObj

export const Primary: Story = {
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled}>
      Button
    </mellow-button>
  `,
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size}>
      Secondary
    </mellow-button>
  `,
}

export const Outline: Story = {
  args: { variant: 'outline' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size}>
      Outline
    </mellow-button>
  `,
}

export const Ghost: Story = {
  args: { variant: 'ghost' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size}>
      Ghost
    </mellow-button>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button size="sm">Small</mellow-button>
      <mellow-button size="md">Medium</mellow-button>
      <mellow-button size="lg">Large</mellow-button>
    </div>
  `,
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => html`
    <mellow-button ?disabled=${args.disabled}>Disabled</mellow-button>
  `,
}
```

**Step 2: Verify in Storybook**

Run: `npx storybook dev -p 6006`
Expected: Open browser to localhost:6006, see Button stories with working controls.

**Step 3: Commit**

```bash
git add src/components/button/button.stories.ts
git commit -m "docs: add Button storybook stories"
```

---

## Phase 5: React Wrappers

### Task 14: Generate React wrappers with @lit/react

**Files:**
- Create: `src/react/index.ts`

**Step 1: Create src/react/index.ts**

```typescript
import { createComponent } from '@lit/react'
import React from 'react'
import { MellowButton } from '../components/button/button.js'

export const MellowButtonReact = createComponent({
  tagName: 'mellow-button',
  elementClass: MellowButton,
  react: React,
})
```

Note: Each new component gets a `createComponent` call added here. This file grows as components are added.

**Step 2: Commit**

```bash
git add src/react/
git commit -m "feat: add React wrappers via @lit/react"
```

---

## Phase 6: Remaining Components

Components are grouped by Figma file. **Before starting each group:**

1. Ask the user to open the corresponding Figma file in desktop
2. Call `get_variable_defs` to extract any new tokens from that file
3. Merge new tokens into the existing JSON files in `src/tokens/`
4. Re-run `npm run tokens` to regenerate CSS/TS
5. Commit the token update: `git commit -m "feat: extract tokens from Figma <FileGroup>"`

Then for each component in the group, follow the TDD pattern from Button (Tasks 11-13):
1. Write failing test → 2. Implement component → 3. Run tests → 4. Add stories → 5. Add React wrapper → 6. Commit

Use `get_design_context` and `get_screenshot` MCP calls to reference actual Figma designs while implementing each component.

Each component below lists its **unique properties and behavior**. The file structure is identical to Button.

---

### Figma File: Forms

### Task 15: Input component

**Tag:** `<mellow-input>`
**Properties:** `type` (text/email/password/number), `value`, `placeholder`, `label`, `error`, `disabled`, `required`
**Key behavior:**
- Wraps native `<input>` in shadow DOM
- Exposes `value` property that syncs with native input
- Fires `mellow-input` and `mellow-change` CustomEvents
- Shows error message below input when `error` is set
- Renders `<label>` above input when `label` is set
- ARIA: `aria-invalid`, `aria-describedby` for error

**Test cases:** renders default, reflects value, shows label, shows error, fires events, disabled state, a11y

---

### Task 16: Textarea component

**Tag:** `<mellow-textarea>`
**Properties:** `value`, `placeholder`, `label`, `error`, `disabled`, `required`, `rows` (default 3), `resize` (none/vertical/both)
**Key behavior:** Same pattern as Input but wraps `<textarea>`. Fires `mellow-input` and `mellow-change`.

---

### Task 17: Checkbox component

**Tag:** `<mellow-checkbox>`
**Properties:** `checked`, `indeterminate`, `disabled`, `label` (via slot)
**Key behavior:**
- Custom styled checkbox (hidden native + visible SVG/CSS check)
- Fires `mellow-change` with `detail: { checked: boolean }`
- Keyboard: Space toggles
- ARIA: `role="checkbox"`, `aria-checked`

---

### Task 18: Radio component

**Tag:** `<mellow-radio>`, `<mellow-radio-group>`
**Properties:** Radio: `value`, `disabled`, `checked`. Group: `name`, `value`, `disabled`
**Key behavior:**
- Radio group manages selection state
- Arrow keys navigate within group
- Fires `mellow-change` on group with `detail: { value: string }`

---

### Task 19: Switch (toggle) component

**Tag:** `<mellow-switch>`
**Properties:** `checked`, `disabled`, `label` (slot)
**Key behavior:**
- Toggle switch UI
- Fires `mellow-change` with `detail: { checked: boolean }`
- ARIA: `role="switch"`, `aria-checked`

---

### Task 20: Select component

**Tag:** `<mellow-select>`, `<mellow-option>`
**Properties:** Select: `value`, `placeholder`, `disabled`, `label`, `error`. Option: `value`, `label`, `disabled`
**Key behavior:**
- Custom dropdown (not native `<select>`)
- Keyboard: Arrow keys navigate, Enter selects, Escape closes
- Fires `mellow-change` with `detail: { value: string }`
- Positioned with CSS anchor positioning or manual calculation

---

### Task 21: Form Field wrapper component

**Tag:** `<mellow-form-field>`
**Properties:** `label`, `error`, `hint`, `required`
**Key behavior:**
- Wraps any form element with label, hint text, and error display
- Slots: default (form element), `label`, `hint`, `error`
- Auto-generates `id` for `<label for>` association

---

### Figma File: Primitives (already extracted tokens in Task 9)

### Task 22: Icon component

**Tag:** `<mellow-icon>`
**Properties:** `name`, `size` (sm/md/lg or number), `color`
**Key behavior:**
- Renders SVG icons
- Accepts icon name, looks up from icon registry
- Provide `registerIcon(name, svg)` function for tree-shakeable icon registration
- `aria-hidden="true"` by default (decorative), `role="img"` when `label` is set

---

### Task 23: Badge component

**Tag:** `<mellow-badge>`
**Properties:** `variant` (info/success/warning/error/neutral), `size` (sm/md)
**Key behavior:** Inline badge/chip with color coding. Slot for content.

---

### Task 24: Tag component

**Tag:** `<mellow-tag>`
**Properties:** `variant`, `removable`, `size`
**Key behavior:** Similar to badge but with optional close button. Fires `mellow-remove` when close clicked.

---

### Task 25: Divider component

**Tag:** `<mellow-divider>`
**Properties:** `orientation` (horizontal/vertical), `spacing` (sm/md/lg)
**Key behavior:** Simple `<hr>` wrapper with token-based styling. `role="separator"`.

---

### Figma File: Layout

### Task 26: Card component

**Tag:** `<mellow-card>`
**Properties:** `variant` (elevated/outlined/filled), `padding` (sm/md/lg)
**Slots:** `header`, default, `footer`
**Key behavior:** Container with optional header/footer sections, shadow/border based on variant.

---

### Task 27: Stack component

**Tag:** `<mellow-stack>`
**Properties:** `direction` (row/column), `gap` (sm/md/lg or CSS value), `align`, `justify`, `wrap`
**Key behavior:** Flex container utility. All properties map to CSS flex properties via tokens.

---

### Task 28: Grid component

**Tag:** `<mellow-grid>`
**Properties:** `columns` (number or template string), `gap`, `align`
**Key behavior:** CSS Grid container utility.

---

### Figma File: Feedback

### Task 29: Alert component

**Tag:** `<mellow-alert>`
**Properties:** `variant` (info/success/warning/error), `dismissible`, `icon`
**Key behavior:** Dismissible alert banner. Fires `mellow-dismiss`. `role="alert"` for screen readers.

---

### Task 30: Toast component

**Tag:** `<mellow-toast>`
**Properties:** `variant`, `duration` (ms, 0 for persistent), `position`
**Key behavior:**
- Provide `MellowToast.show({ message, variant, duration })` static API
- Auto-dismisses after duration
- Stack multiple toasts
- `role="status"`, `aria-live="polite"`

---

### Task 31: Spinner component

**Tag:** `<mellow-spinner>`
**Properties:** `size` (sm/md/lg), `color`
**Key behavior:** CSS animation spinner. `role="progressbar"`, `aria-label`.

---

### Task 32: Skeleton component

**Tag:** `<mellow-skeleton>`
**Properties:** `variant` (text/circular/rectangular), `width`, `height`, `lines` (for text)
**Key behavior:** Loading placeholder with shimmer animation. `aria-busy="true"`.

---

### Task 33: Progress component

**Tag:** `<mellow-progress>`
**Properties:** `value` (0-100), `max`, `variant`, `size`, `label`
**Key behavior:** Progress bar. `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`.

---

### Figma File: Overlay

### Task 34: Modal/Dialog component

**Tag:** `<mellow-dialog>`
**Properties:** `open`, `size` (sm/md/lg/full), `dismissible`
**Slots:** `header`, default, `footer`
**Key behavior:**
- Uses native `<dialog>` element internally
- Focus trap when open
- Escape closes if dismissible
- Fires `mellow-close`
- `aria-modal="true"`, `role="dialog"`

---

### Task 35: Popover component

**Tag:** `<mellow-popover>`
**Properties:** `open`, `placement` (top/bottom/left/right), `trigger` (click/hover)
**Key behavior:**
- Positioned relative to trigger element
- Click outside closes
- Arrow pointing to trigger
- Uses CSS anchor positioning where supported, fallback for older browsers

---

### Task 36: Tooltip component

**Tag:** `<mellow-tooltip>`
**Properties:** `content`, `placement`, `delay`
**Key behavior:** Hover/focus tooltip. `role="tooltip"`, `aria-describedby`.

---

### Task 37: Dropdown component

**Tag:** `<mellow-dropdown>`
**Properties:** `open`, `placement`
**Slots:** `trigger`, default (menu content)
**Key behavior:** Combines popover positioning with menu semantics. Keyboard navigation with arrow keys.

---

### Figma File: Navigation

### Task 38: Tabs component

**Tag:** `<mellow-tabs>`, `<mellow-tab>`, `<mellow-tab-panel>`
**Properties:** Tabs: `selected` (index). Tab: `label`, `disabled`.
**Key behavior:**
- Tab selection with content panels
- Arrow keys navigate between tabs
- `role="tablist"`, `role="tab"`, `role="tabpanel"`
- `aria-selected`, `aria-controls`

---

### Task 39: Breadcrumb component

**Tag:** `<mellow-breadcrumb>`, `<mellow-breadcrumb-item>`
**Properties:** Item: `href`, `current`
**Key behavior:** `<nav aria-label="Breadcrumb">`, `aria-current="page"` on last item. Separator via CSS `::before`.

---

### Task 40: Link component

**Tag:** `<mellow-link>`
**Properties:** `href`, `target`, `variant` (default/subtle), `disabled`
**Key behavior:** Styled anchor. External link indicator when `target="_blank"`. `rel="noopener noreferrer"` auto-added for external.

---

### Task 41: Pagination component

**Tag:** `<mellow-pagination>`
**Properties:** `total`, `page`, `pageSize`, `siblingCount`
**Key behavior:** Page navigation with prev/next, ellipsis for large ranges. Fires `mellow-page-change` with `detail: { page: number }`. `nav` with `aria-label="Pagination"`.

---

### Figma File: Data

### Task 42: Avatar component

**Tag:** `<mellow-avatar>`
**Properties:** `src`, `alt`, `name` (for initials fallback), `size` (sm/md/lg)
**Key behavior:** Image with initials fallback when image fails. Circular by default.

---

### Task 43: Table component

**Tag:** `<mellow-table>`
**Properties:** `columns` (array of column defs), `data` (array of row objects), `striped`, `hoverable`
**Key behavior:**
- Renders `<table>` with proper `<thead>`/`<tbody>`
- Column definitions: `{ key, label, width?, sortable? }`
- Fires `mellow-sort` with `detail: { column, direction }`
- Responsive: horizontal scroll on small screens

---

### Task 44: Accordion component

**Tag:** `<mellow-accordion>`, `<mellow-accordion-item>`
**Properties:** Accordion: `multiple` (allow multiple open). Item: `open`, `disabled`, `header` (slot).
**Key behavior:**
- Expand/collapse sections
- `<details>`/`<summary>` based internally
- Animated open/close
- `aria-expanded`, keyboard Enter/Space to toggle

---

## Phase 7: Final Integration

### Task 45: Update barrel exports and React wrappers

**Files:**
- Modify: `src/index.ts` — add exports for all components
- Modify: `src/react/index.ts` — add `createComponent` calls for all components
- Modify: `package.json` `exports` — add per-component entry points

**Step 1: Update src/index.ts**

Add one `export * from './components/<name>/index.js'` per component.

**Step 2: Update src/react/index.ts**

Add one `createComponent` call per component.

**Step 3: Update package.json exports**

Add per-component paths:
```json
"./button": "./dist/components/button/index.js",
"./input": "./dist/components/input/index.js"
```
(one per component)

**Step 4: Run full build**

Run: `npm run build`
Expected: Clean build, dist/ contains all components

**Step 5: Run full test suite**

Run: `npm test`
Expected: All tests pass, 80%+ coverage

**Step 6: Commit**

```bash
git add src/index.ts src/react/index.ts package.json
git commit -m "feat: finalize exports and React wrappers for all components"
```

---

### Task 46: Update CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

Update with actual build commands, architecture overview, and component patterns now that the project is set up.

**Step 1: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: update CLAUDE.md with project architecture"
```
