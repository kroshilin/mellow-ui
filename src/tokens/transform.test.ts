import { expect } from '@open-wc/testing'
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
