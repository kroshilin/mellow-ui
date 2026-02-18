import { readFileSync, writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { tokensToCSS, tokensToTS } from './transform.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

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

transform()
