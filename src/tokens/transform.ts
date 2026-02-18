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
