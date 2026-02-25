# Component API Reference

Complete API documentation for all `@mellow.io/ds` components.

---

## Forms

### Button

```html
<mellow-button variant="primary" size="md">Save</mellow-button>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'brand' \| 'link'` | `'primary'` | Visual style |
| `size` | `'xs' \| 'md' \| 'xl'` | `'md'` | Button height (32/42/52px) |
| `disabled` | `boolean` | `false` | Disables interaction |
| `loading` | `boolean` | `false` | Shows spinner, disables interaction |

**Slots:** `icon-start`, default (label), `icon-end`

```html
<mellow-button variant="brand" size="xl">
  <svg slot="icon-start" width="24" height="24">...</svg>
  Submit
</mellow-button>

<!-- Icon-only -->
<mellow-button icon-only aria-label="Add">
  <svg slot="icon-start" width="20" height="20">...</svg>
</mellow-button>
```

---

### Input

```html
<mellow-input label="Email" placeholder="you@example.com" size="md"></mellow-input>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'tel' \| 'url' \| 'search'` | `'text'` | Input type |
| `size` | `'sm' \| 'md' \| 'xl'` | `'sm'` | Input height (32/42/52px) |
| `value` | `string` | `''` | Current value |
| `placeholder` | `string` | `''` | Placeholder text |
| `label` | `string` | `''` | Label text |
| `error` | `string` | `''` | Error message (shows error state) |
| `helper` | `string` | `''` | Helper text below input |
| `disabled` | `boolean` | `false` | Disables interaction |
| `required` | `boolean` | `false` | Marks as required |
| `clearable` | `boolean` | `false` | Shows clear button when filled |

**Slots:** `icon-start`, `icon-end`

**Events:**
- `mellow-input` — on every keystroke, `detail: { value: string }`
- `mellow-change` — on blur/commit, `detail: { value: string }`

---

### Textarea

```html
<mellow-textarea label="Message" rows="4" maxlength="256"></mellow-textarea>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Current value |
| `placeholder` | `string` | `''` | Placeholder text |
| `label` | `string` | `''` | Label text |
| `error` | `string` | `''` | Error message |
| `helper` | `string` | `''` | Helper text |
| `disabled` | `boolean` | `false` | Disables interaction |
| `required` | `boolean` | `false` | Marks as required |
| `rows` | `number` | `3` | Visible rows |
| `resize` | `'none' \| 'vertical' \| 'both'` | `'vertical'` | Resize behavior |
| `maxlength` | `number` | `0` | Max characters (0 = unlimited). Shows counter when > 0 |

**Events:** `mellow-input`, `mellow-change` (same as Input)

---

### Checkbox

```html
<mellow-checkbox size="lg">Accept terms</mellow-checkbox>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | Checked state |
| `indeterminate` | `boolean` | `false` | Indeterminate (dash) state |
| `disabled` | `boolean` | `false` | Disables interaction |
| `size` | `'lg' \| 'md' \| 'sm'` | `'lg'` | Checkbox size (24/20/16px) |

**Slots:** default (label)

**Events:** `mellow-change` — `detail: { checked: boolean }`

---

### Radio

Use inside a `<mellow-radio-group>` for managed selection.

```html
<mellow-radio-group name="plan" value="pro">
  <mellow-radio value="free">Free</mellow-radio>
  <mellow-radio value="pro">Pro</mellow-radio>
  <mellow-radio value="enterprise">Enterprise</mellow-radio>
</mellow-radio-group>
```

**mellow-radio:**

| Property | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Radio value |
| `checked` | `boolean` | `false` | Checked state |
| `disabled` | `boolean` | `false` | Disables interaction |
| `size` | `'lg' \| 'md' \| 'sm'` | `'lg'` | Radio size (24/20/16px) |

**mellow-radio-group:**

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | `''` | Group name |
| `value` | `string` | `''` | Selected value |
| `disabled` | `boolean` | `false` | Disables all radios |

**Events:** `mellow-change` on the group — `detail: { value: string }`

---

### Switch

```html
<mellow-switch size="lg">Dark mode</mellow-switch>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | On/off state |
| `disabled` | `boolean` | `false` | Disables interaction |
| `size` | `'lg' \| 'md'` | `'lg'` | Track size (44x24 / 36x20px) |

**Slots:** default (label)

**Events:** `mellow-change` — `detail: { checked: boolean }`

---

### Select

```html
<mellow-select label="Country" placeholder="Choose..." searchable>
  <mellow-option value="us" label="United States"></mellow-option>
  <mellow-option value="uk" label="United Kingdom"></mellow-option>
  <mellow-option value="de" label="Germany"></mellow-option>
</mellow-select>
```

**mellow-select:**

| Property | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Selected value |
| `placeholder` | `string` | `''` | Placeholder when empty |
| `label` | `string` | `''` | Label text |
| `error` | `string` | `''` | Error message |
| `disabled` | `boolean` | `false` | Disables interaction |
| `searchable` | `boolean` | `false` | Enables type-to-filter |

**mellow-option:**

| Property | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Option value |
| `label` | `string` | `''` | Display text |
| `disabled` | `boolean` | `false` | Disables this option |

**Events:** `mellow-change` — `detail: { value: string }`

---

### Form Field

Wraps any input with consistent label, error, and hint layout.

```html
<mellow-form-field label="Username" error="Already taken" required>
  <mellow-input placeholder="Choose a username"></mellow-input>
</mellow-form-field>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `''` | Label text |
| `error` | `string` | `''` | Error message |
| `hint` | `string` | `''` | Hint text |
| `required` | `boolean` | `false` | Shows required indicator |

**Slots:** `label`, default (the input), `error`, `hint`

---

### Datepicker

Calendar component with day, month, and year views. Supports single date and date range selection.

```html
<mellow-datepicker value="2025-03-15"></mellow-datepicker>

<!-- Range mode with presets sidebar -->
<mellow-datepicker mode="range" presets></mellow-datepicker>

<!-- With constraints -->
<mellow-datepicker value="2025-03-15" min-date="2025-03-01" max-date="2025-03-31"></mellow-datepicker>
```

| Property | Type | Default | Attribute | Description |
|---|---|---|---|---|
| `mode` | `'single' \| 'range'` | `'single'` | `mode` | Selection mode |
| `value` | `string` | `''` | `value` | ISO date (`YYYY-MM-DD`) or range (`YYYY-MM-DD/YYYY-MM-DD`) |
| `min-date` | `string` | `''` | `min-date` | Earliest selectable date |
| `max-date` | `string` | `''` | `max-date` | Latest selectable date |
| `presets` | `boolean` | `false` | `presets` | Show presets sidebar |
| `presetItems` | `DatepickerPreset[]` | `[]` | JS only | Custom preset definitions |
| `week-start` | `0 \| 1` | `1` | `week-start` | 0 = Sunday, 1 = Monday |
| `disabled` | `boolean` | `false` | `disabled` | Disables interaction |
| `locale` | `string` | `'en-US'` | `locale` | Locale for Intl month/day names |

**Events:**
- `mellow-change` — on Save click, `detail: { value: string }`
- `mellow-select` — on date click (before save), `detail: { value: string }`

**Views:** Click the month name in the header to switch to months view. Click the year to switch to years view. Selecting a month or year navigates back to the parent view.

**Presets:** When `presets` is enabled and no custom `presetItems` are provided, built-in defaults are shown: Today, Last 7 days, Last 30 days, Last 60 days, Last 90 days, current month, previous month.

**Custom presets:**

```ts
const picker = document.querySelector('mellow-datepicker')
picker.presetItems = [
  {
    label: 'This week',
    getValue: () => {
      const today = new Date()
      const start = new Date(today)
      start.setDate(today.getDate() - today.getDay() + 1)
      const fmt = (d) => d.toISOString().slice(0, 10)
      return { start: fmt(start), end: fmt(today) }
    },
  },
]
```

---

## Primitives

### Badge

```html
<mellow-badge variant="success" size="m">Active</mellow-badge>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'default' \| 'secondary' \| 'accent' \| 'success' \| 'warning' \| 'error' \| 'archive'` | `'default'` | Color variant |
| `size` | `'s' \| 'm'` | `'s'` | Badge size (26/32px) |

**Slots:** `icon-start`, default (label), `icon-end`

---

### Tag

Selectable chip component.

```html
<mellow-tag size="sm" removable>JavaScript</mellow-tag>
<mellow-tag selected>TypeScript</mellow-tag>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `size` | `'sm' \| 'md'` | `'sm'` | Tag size (32/42px) |
| `selected` | `boolean` | `false` | Selected state |
| `disabled` | `boolean` | `false` | Disables interaction |
| `removable` | `boolean` | `false` | Shows remove button |

**Slots:** `icon-start`, default (label), `counter`

**Events:**
- `mellow-select` — on click, `detail: { selected: boolean }`
- `mellow-remove` — when remove button is clicked

---

### Icon

Uses a registry system. Register SVGs, then reference by name.

```ts
import { registerIcon } from '@mellow.io/ds/icon'

registerIcon('check', '<svg viewBox="0 0 20 20">...</svg>')
```

```html
<mellow-icon name="check" size="md"></mellow-icon>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | `''` | Registered icon name |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Icon size (16/20/24/32px) |
| `label` | `string` | `''` | Accessible label (sets `aria-label`) |

---

### Divider

```html
<mellow-divider orientation="horizontal" spacing="md"></mellow-divider>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction |
| `spacing` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'none'` | Margin on each side |

---

## Layout

### Card

```html
<mellow-card variant="elevated" size="compact" heading="Account" subtitle="Manage settings">
  <svg slot="icon" width="24" height="24">...</svg>
  <span slot="actions">
    <mellow-badge variant="success">Active</mellow-badge>
  </span>
  <p>Card body content</p>
</mellow-card>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'elevated' \| 'outlined' \| 'filled'` | `'elevated'` | Visual style |
| `size` | `'compact' \| 'large'` | `'compact'` | Padding (20px / 24px) |
| `heading` | `string` | `''` | Header title |
| `subtitle` | `string` | `''` | Header subtitle |
| `disabled` | `boolean` | `false` | Disabled state |

**Slots:** `icon`, `actions`, default (body)

---

### Stack

```html
<mellow-stack direction="row" gap="md" align="center">
  <div>Item 1</div>
  <div>Item 2</div>
</mellow-stack>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `direction` | `'row' \| 'column'` | `'column'` | Flex direction |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Gap (0/4/8/12/20/24px) |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'stretch'` | Cross-axis alignment |
| `justify` | `'start' \| 'center' \| 'end' \| 'between' \| 'around'` | `'start'` | Main-axis alignment |
| `wrap` | `boolean` | `false` | Allow wrapping |

---

### Grid

```html
<mellow-grid columns="3" gap="md">
  <div>Cell 1</div>
  <div>Cell 2</div>
  <div>Cell 3</div>
</mellow-grid>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `columns` | `number \| string` | `1` | Column count or CSS template |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Gap (0/4/8/12/20/24px) |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'stretch'` | Item alignment |

---

## Feedback

### Alert

```html
<mellow-alert variant="warning" dismissible>
  <span slot="title">Heads up</span>
  <span slot="subtitle">Your trial expires in 3 days.</span>
</mellow-alert>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'info' \| 'accent' \| 'danger' \| 'warning' \| 'success'` | `'info'` | Color variant |
| `dismissible` | `boolean` | `false` | Shows close button |

**Slots:** `icon`, `title`, `subtitle`, default

**Events:** `mellow-dismiss` — when close button is clicked

---

### Toast

Can be used declaratively or programmatically.

```html
<!-- Declarative -->
<mellow-toast variant="success" message="Saved!" duration="3000"></mellow-toast>
```

```ts
// Programmatic
import { MellowToast } from '@mellow.io/ds/toast'

MellowToast.show({
  message: 'Changes saved',
  variant: 'success',
  duration: 3000,
})
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'info' \| 'accent' \| 'danger' \| 'warning' \| 'success'` | `'info'` | Color variant |
| `message` | `string` | `''` | Toast message |
| `duration` | `number` | `5000` | Auto-dismiss delay in ms (0 = no auto-dismiss) |

**Slots:** `icon`

**Events:** `mellow-dismiss` — after exit animation completes

---

### Spinner

```html
<mellow-spinner size="md" label="Loading data..."></mellow-spinner>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Spinner size |
| `label` | `string` | `'Loading'` | Accessible label |

---

### Skeleton

```html
<mellow-skeleton variant="text" width="200px" lines="3"></mellow-skeleton>
<mellow-skeleton variant="circular" width="48px" height="48px"></mellow-skeleton>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'text' \| 'circular' \| 'rectangular'` | `'text'` | Shape |
| `width` | `string` | `''` | CSS width |
| `height` | `string` | `''` | CSS height |
| `lines` | `number` | `1` | Number of text lines |

---

### Progress

```html
<mellow-progress value="65" max="100" label="Uploading..."></mellow-progress>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | `0` | Current value |
| `max` | `number` | `100` | Maximum value |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Bar thickness |
| `label` | `string` | `''` | Label text |

---

### Stepper

Segmented bar indicator for multi-step flows.

```html
<mellow-stepper current="2" total-steps="5" label="Step 3 of 5"></mellow-stepper>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `current` | `number` | `0` | Current step (0-based) |
| `total-steps` | `number` | `7` | Total number of steps |
| `label` | `string` | `''` | Accessible label |

**Also available:** `<mellow-stepper-dots>` (same API, renders dots instead of bars).

### Step

Individual labeled step for wizard flows.

```html
<mellow-step state="completed" title="Account" subtitle="Set up your profile"></mellow-step>
<mellow-step state="current" title="Billing" subtitle="Add payment method"></mellow-step>
<mellow-step state="further" title="Review"></mellow-step>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `state` | `'completed' \| 'current' \| 'further'` | `'further'` | Step state |
| `size` | `'desktop' \| 'mobile'` | `'desktop'` | Layout variant |
| `title` | `string` | `''` | Step title |
| `subtitle` | `string` | `''` | Step description |
| `show-line` | `boolean` | `true` | Show connector line |

**Slots:** `icon`

### Step Timeline

Vertical/horizontal timeline indicator.

```html
<mellow-step-timeline direction="vertical" position="first" title="Order placed" subtitle="Feb 18, 2026"></mellow-step-timeline>
<mellow-step-timeline direction="vertical" position="middle" title="Shipped"></mellow-step-timeline>
<mellow-step-timeline direction="vertical" position="last" title="Delivered"></mellow-step-timeline>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `position` | `'first' \| 'middle' \| 'last' \| 'universal'` | `'universal'` | Controls connector lines |
| `title` | `string` | `''` | Step title |
| `subtitle` | `string` | `''` | Step description |

---

## Overlay

### Dialog

```html
<mellow-dialog open size="md" dismissible>
  <span slot="header">Confirm</span>
  <p>Are you sure you want to delete this item?</p>
  <div slot="footer">
    <mellow-button variant="secondary">Cancel</mellow-button>
    <mellow-button variant="brand">Delete</mellow-button>
  </div>
</mellow-dialog>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Visible state |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Dialog width |
| `dismissible` | `boolean` | `true` | Show close button, close on Escape |

**Slots:** `header`, default (body), `footer`

**Events:** `mellow-close`

---

### Tooltip

```html
<mellow-tooltip content="Copy to clipboard" placement="top">
  <mellow-button>Copy</mellow-button>
</mellow-tooltip>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `content` | `string` | `''` | Tooltip text |
| `subtitle` | `string` | `''` | Secondary description |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Position |
| `delay` | `number` | `200` | Show delay in ms |

**Slots:** default (trigger element)

---

### Popover

```html
<mellow-popover placement="bottom" trigger="click">
  <mellow-button slot="trigger">Options</mellow-button>
  <div>Popover content here</div>
</mellow-popover>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Visible state |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Position |
| `trigger` | `'click' \| 'hover'` | `'click'` | Trigger mode |

**Slots:** `trigger`, default (content)

**Events:** `mellow-toggle` — `detail: { open: boolean }`

---

### Dropdown

```html
<mellow-dropdown placement="bottom-start" searchable>
  <mellow-button slot="trigger">Menu</mellow-button>
  <mellow-dropdown-item>Edit</mellow-dropdown-item>
  <mellow-dropdown-item>Duplicate</mellow-dropdown-item>
  <mellow-dropdown-item disabled>Delete</mellow-dropdown-item>
</mellow-dropdown>
```

**mellow-dropdown:**

| Property | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Visible state |
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | Position |
| `size` | `'xl' \| 'xs'` | `'xl'` | Item size (48px / compact) |
| `searchable` | `boolean` | `false` | Show search input |

**mellow-dropdown-item:**

| Property | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Disables interaction |
| `selected` | `boolean` | `false` | Selected state |
| `size` | `'xl' \| 'xs'` | `'xl'` | Item size |

**Slots (dropdown):** `trigger`, `action`, default (items)
**Slots (item):** `prefix`, default (label), `suffix`

**Events:**
- `mellow-select` — `detail: { value: string }`
- `mellow-search` — `detail: { query: string }`

---

## Navigation

### Tabs

```html
<mellow-tabs size="lg" selected="0">
  <mellow-tab label="Overview"></mellow-tab>
  <mellow-tab label="Settings"></mellow-tab>
  <mellow-tab label="Billing" disabled></mellow-tab>

  <mellow-tab-panel>Overview content</mellow-tab-panel>
  <mellow-tab-panel>Settings content</mellow-tab-panel>
  <mellow-tab-panel>Billing content</mellow-tab-panel>
</mellow-tabs>
```

**mellow-tabs:**

| Property | Type | Default | Description |
|---|---|---|---|
| `selected` | `number` | `0` | Active tab index |
| `size` | `'lg' \| 'md' \| 'sm'` | `'lg'` | Tab height (52/42/32px) |

**mellow-tab:**

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `''` | Tab label |
| `disabled` | `boolean` | `false` | Disables tab |
| `configuration` | `'label-only' \| 'label-icon' \| 'icon-label' \| 'icon-only' \| 'label-counter'` | `'label-only'` | Content layout |
| `counter` | `number` | — | Counter badge value (for `label-counter` config) |

**Events:** `mellow-tab-change` — `detail: { index: number }`

---

### Breadcrumb

```html
<mellow-breadcrumb>
  <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
  <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
  <mellow-breadcrumb-item current>Widget</mellow-breadcrumb-item>
</mellow-breadcrumb>
```

**mellow-breadcrumb-item:**

| Property | Type | Default | Description |
|---|---|---|---|
| `href` | `string` | `''` | Link URL (renders as `<a>` when set) |
| `current` | `boolean` | `false` | Marks as current page |

---

### Pagination

```html
<mellow-pagination total="250" page="1" page-size="10" type="default"></mellow-pagination>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `total` | `number` | `0` | Total item count |
| `page` | `number` | `1` | Current page |
| `page-size` | `number` | `10` | Items per page |
| `sibling-count` | `number` | `1` | Pages shown on each side of current |
| `type` | `'default' \| 'icons' \| 'prev-next'` | `'default'` | Visual variant |

**Events:** `mellow-page-change` — `detail: { page: number }`

---

### Link

```html
<mellow-link href="/about" variant="default">About us</mellow-link>
```

| Property | Type | Default | Description |
|---|---|---|---|
| `href` | `string` | `''` | URL |
| `target` | `string` | `''` | Link target (`_blank`, etc.) |
| `variant` | `'default' \| 'subtle'` | `'default'` | Visual style |
| `disabled` | `boolean` | `false` | Disables interaction |

---

## Data

### Table

```html
<mellow-table striped hoverable size="m" show-footer total-rows="155" page-size="50"></mellow-table>
```

Columns and data are set via JavaScript properties:

```ts
const table = document.querySelector('mellow-table')
table.columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'amount', label: 'Amount', align: 'right' },
]
table.data = [
  { name: 'Alice', email: 'alice@co.com', amount: '$120' },
  { name: 'Bob', email: 'bob@co.com', amount: '$85' },
]
```

| Property | Type | Default | Description |
|---|---|---|---|
| `columns` | `TableColumn[]` | `[]` | Column definitions (JS only) |
| `data` | `Record[]` | `[]` | Row data (JS only) |
| `striped` | `boolean` | `false` | Alternate row shading |
| `hoverable` | `boolean` | `false` | Row hover effect |
| `bordered` | `boolean` | `false` | Column borders |
| `size` | `'m' \| 'l'` | `'m'` | Row height (56/74px) |
| `selectedRows` | `Set<number>` | `new Set()` | Selected row indices (JS only) |
| `show-footer` | `boolean` | `false` | Show pagination footer |
| `page-size` | `number` | `50` | Rows per page |
| `current-page` | `number` | `1` | Current page |
| `total-rows` | `number` | `0` | Total row count |
| `empty-text` | `string` | `'No data available'` | Empty state text |

**TableColumn shape:**

```ts
interface TableColumn {
  key: string
  label: string
  width?: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}
```

**Events:**
- `mellow-sort` — `detail: { column: string, direction: 'asc' | 'desc' }`
- `mellow-page-change` — `detail: { page: number }`
- `mellow-page-size-change` — `detail: { pageSize: number }`

---

### Avatar

```html
<mellow-avatar src="/photo.jpg" alt="Jane Doe" size="md"></mellow-avatar>
<mellow-avatar name="Jane Doe" size="lg"></mellow-avatar>  <!-- shows initials -->
```

| Property | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | `''` | Image URL |
| `alt` | `string` | `''` | Alt text |
| `name` | `string` | `''` | Name (used for initials fallback) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Avatar size |

---

### Accordion

```html
<mellow-accordion>
  <mellow-accordion-item header="Section 1" open>
    <p>Content for section 1</p>
  </mellow-accordion-item>
  <mellow-accordion-item header="Section 2">
    <p>Content for section 2</p>
  </mellow-accordion-item>
</mellow-accordion>
```

**mellow-accordion:**

| Property | Type | Default | Description |
|---|---|---|---|
| `multiple` | `boolean` | `false` | Allow multiple items open |

**mellow-accordion-item:**

| Property | Type | Default | Description |
|---|---|---|---|
| `header` | `string` | `''` | Section title |
| `open` | `boolean` | `false` | Expanded state |
| `disabled` | `boolean` | `false` | Disables interaction |

**Events:** `mellow-toggle` on each item — `detail: { open: boolean }`

---

## React Wrappers

Every component has a React wrapper exported from `@mellow.io/ds/react`. The naming pattern is `Mellow<Component>React`.

```tsx
import {
  MellowButtonReact,
  MellowInputReact,
  MellowSelectReact,
  MellowOptionReact,
  MellowCheckboxReact,
  MellowSwitchReact,
  MellowTabsReact,
  MellowTabReact,
  MellowTabPanelReact,
  MellowDatepickerReact,
  MellowTableReact,
  MellowDialogReact,
  MellowToastReact,
  // ... all 39 components
} from '@mellow.io/ds/react'
```

Event props use the `onMellow*` naming convention:

| Event | React Prop |
|---|---|
| `mellow-change` | `onMellowChange` |
| `mellow-input` | `onMellowInput` |
| `mellow-select` | `onMellowSelect` |
| `mellow-dismiss` | `onMellowDismiss` |
| `mellow-close` | `onMellowClose` |
| `mellow-toggle` | `onMellowToggle` |
| `mellow-sort` | `onMellowSort` |
| `mellow-page-change` | `onMellowPageChange` |
| `mellow-tab-change` | `onMellowTabChange` |
| `mellow-remove` | `onMellowRemove` |
| `mellow-search` | `onMellowSearch` |
| `mellow-page-size-change` | `onMellowPageSizeChange` |
