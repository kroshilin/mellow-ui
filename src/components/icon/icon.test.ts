import { html, fixture, expect } from '@open-wc/testing'
import type { MellowIcon } from './icon.js'
import './icon.js'
import { registerIcon, getIcon } from './icon-registry.js'
import { iconNames } from './icons.js'

const testSvg = '<svg viewBox="0 0 20 20" fill="none" width="20" height="20"><path d="M10 4v12" stroke="currentColor" stroke-width="2"/></svg>'

describe('mellow-icon', () => {
  beforeEach(() => {
    registerIcon('test-icon', testSvg)
  })

  it('renders', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    expect(el).to.exist
  })

  it('has default size of md', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('reflects sm size attribute', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon" size="sm"></mellow-icon>`)
    expect(el.size).to.equal('sm')
  })

  it('reflects lg size attribute', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon" size="lg"></mellow-icon>`)
    expect(el.size).to.equal('lg')
  })

  it('reflects xl size attribute', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon" size="xl"></mellow-icon>`)
    expect(el.size).to.equal('xl')
  })

  it('renders registered icon SVG', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    const svg = el.shadowRoot!.querySelector('svg')
    expect(svg).to.exist
    expect(svg!.getAttribute('viewBox')).to.equal('0 0 20 20')
  })

  it('is aria-hidden by default (decorative)', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    expect(el.getAttribute('aria-hidden')).to.equal('true')
    expect(el.hasAttribute('role')).to.be.false
  })

  it('sets role=img and aria-label when label is provided', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon" label="Add item"></mellow-icon>`)
    expect(el.getAttribute('role')).to.equal('img')
    expect(el.getAttribute('aria-label')).to.equal('Add item')
    expect(el.hasAttribute('aria-hidden')).to.be.false
  })

  it('renders nothing for unknown icon', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="nonexistent"></mellow-icon>`)
    const svg = el.shadowRoot!.querySelector('svg')
    expect(svg).to.not.exist
  })

  it('reflects name attribute', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    expect(el.name).to.equal('test-icon')
    expect(el.getAttribute('name')).to.equal('test-icon')
  })

  it('updates accessibility when label changes', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="test-icon"></mellow-icon>`)
    expect(el.getAttribute('aria-hidden')).to.equal('true')

    el.label = 'Search'
    await el.updateComplete

    expect(el.getAttribute('role')).to.equal('img')
    expect(el.getAttribute('aria-label')).to.equal('Search')
    expect(el.hasAttribute('aria-hidden')).to.be.false
  })
})

describe('icon catalog', () => {
  it('exports 295 icon names', () => {
    expect(iconNames).to.have.lengthOf(295)
  })

  it('has all icons registered in the registry', () => {
    for (const name of iconNames) {
      const svg = getIcon(name)
      expect(svg, `icon "${name}" should be registered`).to.be.a('string')
      expect(svg, `icon "${name}" should contain <svg`).to.include('<svg')
    }
  })

  it('includes custom Figma icons', () => {
    const custom = ['arrange', 'arrow-down-up', 'filter-2', 'filtered', 'mellow', 'search-listing', 'shield-check', 'sparkles']
    for (const name of custom) {
      expect(getIcon(name), `custom icon "${name}" should be registered`).to.be.a('string')
    }
  })

  it('all icons use currentColor for theming', () => {
    for (const name of iconNames) {
      const svg = getIcon(name)!
      expect(svg, `icon "${name}" should use currentColor`).to.include('currentColor')
    }
  })

  it('renders a catalog icon via the component', async () => {
    const el = await fixture<MellowIcon>(html`<mellow-icon name="activity"></mellow-icon>`)
    const svg = el.shadowRoot!.querySelector('svg')
    expect(svg).to.exist
    expect(svg!.getAttribute('viewBox')).to.equal('0 0 24 24')
  })
})
