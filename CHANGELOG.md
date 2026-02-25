# Changelog

All notable changes to `@mellow.io/ds` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2026-02-20

### Added

- **Icon catalog** — 295 icons from Figma (287 feather-icons + 8 custom)
  - Opt-in import: `import '@mellow.io/ds/icons'`
  - Registers all icons via `registerIcon()` for use with `<mellow-icon name="...">`
  - Custom Figma icons: `arrange`, `arrow-down-up`, `filter-2`, `filtered`, `mellow`, `search-listing`, `shield-check`, `sparkles`
  - Exported `iconNames` array and `IconName` type for discoverability
  - 121 KB raw / 14.5 KB gzipped — tree-shakeable (only loaded when imported)
  - Regenerate with `npm run generate:icons`

## [0.3.0] - 2026-02-20

### Added

- **Corporate fonts** — Suisse Int'l (400/500/600 + italics) and PP Neue World (400) bundled as woff2
  - Opt-in import: `import '@mellow.io/ds/fonts'`
  - Registers `@font-face` declarations and applies font families to `:root` and `body`
  - Sets `--mellow-typography-font-family-body`, `--mellow-typography-font-family-header`, `--mellow-typography-font-family-accent`
  - Total ~395KB woff2 (converted from OTF source files)
  - Tree-shakeable: fonts are never loaded unless explicitly imported

## [0.2.1] - 2026-02-19

### Changed

- Reserve `$`-prefixed identifiers in esbuild minifier (`reserveProps: /^\$/`)

## [0.2.0] - 2026-02-19

### Added

- **Datepicker** (`<mellow-datepicker>`) — Calendar component with day, month, and year views
  - Single date and date range selection modes (`mode="single"` / `mode="range"`)
  - Preset ranges sidebar (`presets` attribute) with built-in defaults (Today, Last 7/30/60/90 days, current & previous month)
  - Custom presets via `presetItems` JS property
  - Min/max date constraints (`min-date`, `max-date` attributes)
  - Configurable week start (Monday or Sunday via `week-start`)
  - Locale-aware month/day names via `locale` attribute
  - Keyboard navigation (arrow keys in days view)
  - Range hover preview
  - "Today" quick-nav and "Save" confirmation footer
  - Events: `mellow-change` (on save), `mellow-select` (on date click)
  - React wrapper: `MellowDatepickerReact`
  - Tree-shakeable import: `@mellow.io/ds/datepicker`

## [0.1.1] - 2026-02-18

### Added

- Initial release with 31 components
- Figma-sourced design tokens
- React wrappers via `@lit/react`
- Storybook 10 stories
- Web Test Runner + Playwright test suite
