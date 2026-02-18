import { writeFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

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
