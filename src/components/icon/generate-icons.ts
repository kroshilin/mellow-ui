/**
 * Icon generation script.
 * Reads the Figma icon list and extracts SVGs from the feather-icons package.
 * Custom icons not in feather are output as TODO placeholders.
 *
 * Usage: npx tsx src/components/icon/generate-icons.ts
 */
import feather from 'feather-icons'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

interface FigmaIcon {
  name: string
  frame_id: string
  size20_id: string
}

// Name mapping: Figma name → feather icon key (kebab-case)
// Most icons map directly via lowercase + replace spaces with hyphens.
// Special cases are listed here.
const NAME_OVERRIDES: Record<string, string> = {
  'Check circle 2': 'check-circle',
  'Check circle': 'check-circle',
}

// Icons that have no feather equivalent — hand-crafted from Figma exports
const CUSTOM_ICONS: Record<string, string> = {
  'arrange':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>',
  'arrow-down-up':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="4" x2="7" y2="20"/><polyline points="3 16 7 20 11 16"/><line x1="17" y1="20" x2="17" y2="4"/><polyline points="13 8 17 4 21 8"/></svg>',
  'filter-2':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>',
  'filtered':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 3H2l8 9.46V19l4 2V12.46L22 3z"/></svg>',
  'mellow':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="-2 -2.16 24 24" fill="currentColor"><path d="M7.08 19.69l7.78-19.69h-1.25L6.87 16.36 2.91 5.49H0l5.16 14.2h1.92z"/><path d="M12.23 19.69L20 0h-1.25L12.01 16.36 8.05 5.49H5.14l5.16 14.2h1.93z"/></svg>',
  'search-listing':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="4" x2="18" y2="4"/><line x1="2" y1="10" x2="6" y2="10"/><line x1="2" y1="16" x2="6" y2="16"/><circle cx="15" cy="13" r="5"/><line x1="19" y1="17" x2="22" y2="20"/></svg>',
  'shield-check':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  'sparkles':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="-1 -1 19 19" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M10.998.165l.449 1.993a5.67 5.67 0 0 0 4.391 4.391l1.993.449-1.993.449a5.67 5.67 0 0 0-4.391 4.391l-.449 1.993-.449-1.993a5.67 5.67 0 0 0-4.391-4.391L4.165 5.998l1.993-.449a5.67 5.67 0 0 0 4.391-4.391L10.998.165z"/><path d="M4.331 8.498l.321 1.424a3.77 3.77 0 0 0 2.423 2.423l1.424.32-1.424.321a3.77 3.77 0 0 0-2.423 2.423l-.32 1.424-.321-1.424a3.77 3.77 0 0 0-2.423-2.423L.165 12.665l1.424-.321a3.77 3.77 0 0 0 2.423-2.423l.32-1.424z"/></svg>',
}

function figmaNameToKebab(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-')
}

function getFeatherSvgContent(featherKey: string): string | null {
  const icon = feather.icons[featherKey]
  if (!icon) return null
  // feather.icons[key].contents has the inner SVG paths (no wrapping <svg> tag)
  // feather.icons[key].toSvg() returns full <svg> with 24x24 viewBox
  return icon.toSvg({
    'stroke-width': 2,
    width: 24,
    height: 24,
  })
}

function run(): void {
  const figmaIcons: FigmaIcon[] = JSON.parse(
    readFileSync('/tmp/figma-icons.json', 'utf-8')
  )

  const matched: Array<{ kebab: string; svg: string }> = []
  const unmatched: FigmaIcon[] = []

  for (const icon of figmaIcons) {
    const kebab = NAME_OVERRIDES[icon.name]
      ? figmaNameToKebab(NAME_OVERRIDES[icon.name])
      : figmaNameToKebab(icon.name)

    if (CUSTOM_ICONS[kebab]) {
      matched.push({ kebab, svg: CUSTOM_ICONS[kebab] })
      continue
    }

    const overrideKey = NAME_OVERRIDES[icon.name]
    const featherKey = overrideKey ?? kebab
    const svg = getFeatherSvgContent(featherKey)

    if (svg) {
      matched.push({ kebab, svg })
    } else {
      unmatched.push(icon)
    }
  }

  // Deduplicate by kebab name (Check circle and Check circle 2 both map to check-circle)
  const seen = new Set<string>()
  const deduped = matched.filter((m) => {
    if (seen.has(m.kebab)) return false
    seen.add(m.kebab)
    return true
  })

  // Sort alphabetically
  deduped.sort((a, b) => a.kebab.localeCompare(b.kebab))

  // Generate TypeScript file
  const lines: string[] = [
    '/**',
    ' * Auto-generated icon catalog — DO NOT EDIT MANUALLY.',
    ` * ${deduped.length} icons (feather-icons + custom Figma exports).`,
    ' * Run: npx tsx src/components/icon/generate-icons.ts',
    ' */',
    "import { registerIcon } from './icon-registry.js'",
    '',
  ]

  for (const { kebab, svg } of deduped) {
    // Escape backticks and backslashes for template literal safety
    const escaped = svg.replace(/\\/g, '\\\\').replace(/`/g, '\\`')
    lines.push(`registerIcon('${kebab}', \`${escaped}\`)`)
  }

  // Add icon names export for discoverability
  lines.push('')
  lines.push('/** All registered icon names. */')
  lines.push(
    `export const iconNames = [${deduped.map((d) => `'${d.kebab}'`).join(', ')}] as const`
  )
  lines.push('')
  lines.push('export type IconName = (typeof iconNames)[number]')
  lines.push('')

  const outPath = resolve(__dirname, 'icons.ts')
  writeFileSync(outPath, lines.join('\n'))

  // Report
  // eslint-disable-next-line no-console
  console.log(`Generated ${outPath}`)
  // eslint-disable-next-line no-console
  console.log(`  Matched: ${deduped.length} icons`)
  // eslint-disable-next-line no-console
  console.log(`  Unmatched (need custom SVGs): ${unmatched.length}`)
  if (unmatched.length > 0) {
    for (const u of unmatched) {
      // eslint-disable-next-line no-console
      console.log(`    - "${u.name}" (frame: ${u.frame_id})`)
    }
  }
}

run()
