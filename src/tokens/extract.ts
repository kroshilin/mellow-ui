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

function extract(): void {
  mkdirSync(resolve(__dirname, 'generated'), { recursive: true })

  // ===========================================
  // Colors — extracted from Figma Primitives
  // ===========================================
  const colors: TokenFile = {
    name: 'colors',
    tokens: [
      // Primary brand
      { name: 'primary-mellow-orange', value: '#FF6F23' },
      { name: 'primary-porcelain', value: '#F8F2E9' },
      { name: 'primary-peach-glaze', value: '#F6D8BA' },
      { name: 'primary-stone-beige', value: '#EDE2D6' },
      { name: 'primary-mint-haze', value: '#C6D3CE' },
      { name: 'primary-shark', value: '#232222' },
      { name: 'primary-white', value: '#FFFFFF' },

      // Secondary brand
      { name: 'secondary-rainwater', value: '#b1c6c3' },
      { name: 'secondary-pine-green', value: '#5e8b7f' },
      { name: 'secondary-pumpkin-flame', value: '#ff8f25' },
      { name: 'secondary-mossy-rock', value: '#5d766f' },
      { name: 'secondary-matcha-cloud', value: '#e2eed3' },
      { name: 'secondary-seafoam', value: '#a2c9c4' },
      { name: 'secondary-honey-glow', value: '#ffb772' },

      // White scale
      { name: 'white-50', value: '#ffffff' },
      { name: 'white-100', value: '#efefef' },
      { name: 'white-200', value: '#dcdcdc' },
      { name: 'white-300', value: '#bdbdbd' },
      { name: 'white-400', value: '#989898' },
      { name: 'white-500', value: '#7c7c7c' },
      { name: 'white-600', value: '#656565' },
      { name: 'white-700', value: '#525252' },
      { name: 'white-800', value: '#464646' },
      { name: 'white-900', value: '#3d3d3d' },
      { name: 'white-950', value: '#292929' },

      // Black scale
      { name: 'black-50', value: '#f6f6f6' },
      { name: 'black-100', value: '#e7e7e7' },
      { name: 'black-200', value: '#d1d1d1' },
      { name: 'black-300', value: '#b0b0b0' },
      { name: 'black-400', value: '#888888' },
      { name: 'black-500', value: '#6d6d6d' },
      { name: 'black-600', value: '#5d5d5d' },
      { name: 'black-700', value: '#4f4f4f' },
      { name: 'black-800', value: '#454545' },
      { name: 'black-900', value: '#3d3d3d' },
      { name: 'black-950', value: '#000000' },

      // Shark scale
      { name: 'shark-50', value: '#f6f5f5' },
      { name: 'shark-100', value: '#e7e6e6' },
      { name: 'shark-200', value: '#d1d0d0' },
      { name: 'shark-300', value: '#b1afb0' },
      { name: 'shark-400', value: '#8a8686' },
      { name: 'shark-500', value: '#6f6b6b' },
      { name: 'shark-600', value: '#5f5b5b' },
      { name: 'shark-700', value: '#504e4f' },
      { name: 'shark-800', value: '#464444' },
      { name: 'shark-900', value: '#3d3c3c' },
      { name: 'shark-950', value: '#232222' },

      // Pearl Bush scale
      { name: 'pearl-bush-50', value: '#faf6f2' },
      { name: 'pearl-bush-100', value: '#ede2d6' },
      { name: 'pearl-bush-200', value: '#e4d3c4' },
      { name: 'pearl-bush-300', value: '#d3b69e' },
      { name: 'pearl-bush-400', value: '#c19476' },
      { name: 'pearl-bush-500', value: '#b47c5b' },
      { name: 'pearl-bush-600', value: '#a66950' },
      { name: 'pearl-bush-700', value: '#8a5544' },
      { name: 'pearl-bush-800', value: '#71463b' },
      { name: 'pearl-bush-900', value: '#5c3b32' },
      { name: 'pearl-bush-950', value: '#311d19' },

      // Merino scale
      { name: 'merino-50', value: '#f8f2e9' },
      { name: 'merino-100', value: '#f5eddf' },
      { name: 'merino-200', value: '#ead8be' },
      { name: 'merino-300', value: '#dcbc95' },
      { name: 'merino-400', value: '#cd9b6a' },
      { name: 'merino-500', value: '#c2824d' },
      { name: 'merino-600', value: '#b46e42' },
      { name: 'merino-700', value: '#965738' },
      { name: 'merino-800', value: '#794733' },
      { name: 'merino-900', value: '#623c2c' },
      { name: 'merino-950', value: '#351d15' },

      // Orange scale
      { name: 'orange-50', value: '#fcf2e8' },
      { name: 'orange-100', value: '#f9e5d1' },
      { name: 'orange-200', value: '#f6d8ba' },
      { name: 'orange-300', value: '#f9b588' },
      { name: 'orange-400', value: '#fc9356' },
      { name: 'orange-500', value: '#ff6f23' },
      { name: 'orange-600', value: '#f04706' },
      { name: 'orange-700', value: '#c73307' },
      { name: 'orange-800', value: '#9e290e' },
      { name: 'orange-900', value: '#7f250f' },
      { name: 'orange-950', value: '#450f05' },

      // Viridian Green scale
      { name: 'viridian-green-50', value: '#f5f8f8' },
      { name: 'viridian-green-100', value: '#dde5e3' },
      { name: 'viridian-green-200', value: '#c6d3ce' },
      { name: 'viridian-green-300', value: '#92afa6' },
      { name: 'viridian-green-400', value: '#5e8b7f' },
      { name: 'viridian-green-500', value: '#4e7e72' },
      { name: 'viridian-green-600', value: '#3d645c' },
      { name: 'viridian-green-700', value: '#33524b' },
      { name: 'viridian-green-800', value: '#2c433e' },
      { name: 'viridian-green-900', value: '#283936' },
      { name: 'viridian-green-950', value: '#13201d' },

      // Yellow Sea scale
      { name: 'yellow-sea-50', value: '#fffdea' },
      { name: 'yellow-sea-100', value: '#fff6c5' },
      { name: 'yellow-sea-200', value: '#ffed85' },
      { name: 'yellow-sea-300', value: '#ffdd46' },
      { name: 'yellow-sea-400', value: '#ffca1b' },
      { name: 'yellow-sea-500', value: '#ffa800' },
      { name: 'yellow-sea-600', value: '#e27f00' },
      { name: 'yellow-sea-700', value: '#bb5802' },
      { name: 'yellow-sea-800', value: '#984308' },
      { name: 'yellow-sea-900', value: '#7c370b' },
      { name: 'yellow-sea-950', value: '#481b00' },

      // Red Punch scale
      { name: 'red-punch-50', value: '#fef4f2' },
      { name: 'red-punch-100', value: '#fee6e2' },
      { name: 'red-punch-200', value: '#fdd2cb' },
      { name: 'red-punch-300', value: '#fbb1a6' },
      { name: 'red-punch-400', value: '#f68473' },
      { name: 'red-punch-500', value: '#ec5d47' },
      { name: 'red-punch-600', value: '#db4933' },
      { name: 'red-punch-700', value: '#b7321e' },
      { name: 'red-punch-800', value: '#972d1d' },
      { name: 'red-punch-900', value: '#7d2b1f' },
      { name: 'red-punch-950', value: '#44120b' },

      // Peach Glaze scale
      { name: 'peach-glaze-50', value: '#f8f2e9' },
      { name: 'peach-glaze-100', value: '#f7e5d1' },
      { name: 'peach-glaze-200', value: '#f6d8ba' },
      { name: 'peach-glaze-300', value: '#f9b588' },
      { name: 'peach-glaze-400', value: '#fb9356' },
      { name: 'peach-glaze-500', value: '#fe6f23' },

      // Semantic background
      { name: 'bg-primary', value: '#f8f2e9' },
      { name: 'bg-secondary', value: '#ede2d6' },
      { name: 'bg-tertiary', value: '#e4d3c4' },
      { name: 'bg-surface-primary', value: '#ffffff' },
      { name: 'bg-surface-secondary', value: '#faf6f2' },
      { name: 'bg-surface-tertiary', value: '#f5eddf' },
      { name: 'bg-surface-brand-2', value: '#f6d8ba' },

      // Service
      { name: 'service-white', value: '#ffffff' },
      { name: 'service-black', value: '#232222' },
    ],
  }

  // ===========================================
  // Typography — extracted from Figma Primitives
  // ===========================================
  const typography: TokenFile = {
    name: 'typography',
    tokens: [
      // Font families
      { name: 'font-family-accent', value: "'PP Neue World', serif" },
      { name: 'font-family-header', value: "'Suisse Int\\'l', system-ui, sans-serif" },
      { name: 'font-family-body', value: "'Suisse Int\\'l', system-ui, sans-serif" },

      // Font sizes
      { name: 'font-size-sm', value: '14px' },
      { name: 'font-size-md', value: '18px' },
      { name: 'font-size-lg', value: '22px' },
      { name: 'font-size-xl', value: '28px' },
      { name: 'font-size-2xl', value: '36px' },

      // Font weights
      { name: 'font-weight-regular', value: '400' },
      { name: 'font-weight-medium', value: '500' },
      { name: 'font-weight-semibold', value: '600' },

      // Line heights
      { name: 'line-height-sm', value: '18px' },
      { name: 'line-height-md', value: '24px' },
      { name: 'line-height-lg', value: '26px' },
      { name: 'line-height-xl', value: '28px' },
      { name: 'line-height-2xl', value: '32px' },
      { name: 'line-height-3xl', value: '42px' },
    ],
  }

  // ===========================================
  // Spacing — not present in Primitives Figma file, placeholder values
  // Will be extracted from component files as they are opened
  // ===========================================
  const spacing: TokenFile = {
    name: 'spacing',
    tokens: [
      { name: '2xs', value: '0.125rem' },
      { name: 'xs', value: '0.25rem' },
      { name: 'sm', value: '0.5rem' },
      { name: 'md', value: '1rem' },
      { name: 'lg', value: '1.5rem' },
      { name: 'xl', value: '2rem' },
      { name: '2xl', value: '3rem' },
      { name: '3xl', value: '4rem' },
    ],
  }

  // ===========================================
  // Shadows — not present in Primitives variables
  // ===========================================
  const shadows: TokenFile = {
    name: 'shadows',
    tokens: [
      { name: 'sm', value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' },
      { name: 'md', value: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' },
      { name: 'lg', value: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)' },
    ],
  }

  // ===========================================
  // Radii — not present in Primitives variables
  // ===========================================
  const radii: TokenFile = {
    name: 'radii',
    tokens: [
      { name: 'sm', value: '0.25rem' },
      { name: 'md', value: '0.375rem' },
      { name: 'lg', value: '0.5rem' },
      { name: 'xl', value: '0.75rem' },
      { name: 'full', value: '9999px' },
    ],
  }

  for (const file of [colors, typography, spacing, shadows, radii]) {
    writeTokenFile(file)
  }
}

extract()
