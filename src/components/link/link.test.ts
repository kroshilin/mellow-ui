import { html, fixture, expect } from '@open-wc/testing'
import type { MellowLink } from './link.js'
import './link.js'

describe('mellow-link', () => {
  it('renders an anchor element in shadow DOM', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/home">Home</mellow-link>`)
    const anchor = el.shadowRoot!.querySelector('a')!
    expect(anchor).to.exist
  })

  it('sets href attribute on the anchor', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="https://example.com">Link</mellow-link>`)
    const anchor = el.shadowRoot!.querySelector('a')!
    expect(anchor.getAttribute('href')).to.equal('https://example.com')
  })

  it('uses default variant by default', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/test">Test</mellow-link>`)
    expect(el.variant).to.equal('default')
  })

  it('reflects subtle variant attribute', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/test" variant="subtle">Test</mellow-link>`)
    expect(el.variant).to.equal('subtle')
    expect(el.getAttribute('variant')).to.equal('subtle')
  })

  it('disables the link when disabled attribute is set', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/test" disabled>Test</mellow-link>`)
    const anchor = el.shadowRoot!.querySelector('a')!
    expect(el.disabled).to.be.true
    expect(anchor.getAttribute('aria-disabled')).to.equal('true')
    expect(anchor.getAttribute('tabindex')).to.equal('-1')
  })

  it('adds rel="noopener noreferrer" for target="_blank"', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="https://example.com" target="_blank">External</mellow-link>`)
    const anchor = el.shadowRoot!.querySelector('a')!
    expect(anchor.getAttribute('rel')).to.equal('noopener noreferrer')
  })

  it('shows external icon for target="_blank"', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="https://example.com" target="_blank">External</mellow-link>`)
    const icon = el.shadowRoot!.querySelector('.external-icon')
    expect(icon).to.exist
  })

  it('does not show external icon for regular links', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/home">Home</mellow-link>`)
    const icon = el.shadowRoot!.querySelector('.external-icon')
    expect(icon).to.not.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowLink>(html`<mellow-link href="/home">Accessible Link</mellow-link>`)
    await expect(el).to.be.accessible({
      ignoredRules: ['color-contrast'],
    })
  })
})
