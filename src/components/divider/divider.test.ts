import { html, fixture, expect } from '@open-wc/testing'
import type { MellowDivider } from './divider.js'
import './divider.js'

describe('mellow-divider', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider></mellow-divider>`)
    expect(el).to.exist
    expect(el.orientation).to.equal('horizontal')
    expect(el.spacing).to.equal('none')
  })

  it('renders a div with role="separator"', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider></mellow-divider>`)
    const div = el.shadowRoot!.querySelector('.divider')!
    expect(div).to.exist
    expect(div.getAttribute('role')).to.equal('separator')
  })

  it('sets aria-orientation to horizontal by default', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider></mellow-divider>`)
    const div = el.shadowRoot!.querySelector('.divider')!
    expect(div.getAttribute('aria-orientation')).to.equal('horizontal')
  })

  it('reflects vertical orientation', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider orientation="vertical"></mellow-divider>`)
    expect(el.orientation).to.equal('vertical')
    const div = el.shadowRoot!.querySelector('.divider')!
    expect(div.getAttribute('aria-orientation')).to.equal('vertical')
  })

  it('reflects spacing sm attribute', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider spacing="sm"></mellow-divider>`)
    expect(el.spacing).to.equal('sm')
    expect(el.getAttribute('spacing')).to.equal('sm')
  })

  it('reflects spacing md attribute', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider spacing="md"></mellow-divider>`)
    expect(el.spacing).to.equal('md')
    expect(el.getAttribute('spacing')).to.equal('md')
  })

  it('reflects spacing lg attribute', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider spacing="lg"></mellow-divider>`)
    expect(el.spacing).to.equal('lg')
    expect(el.getAttribute('spacing')).to.equal('lg')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowDivider>(html`<mellow-divider></mellow-divider>`)
    await expect(el).to.be.accessible()
  })
})
