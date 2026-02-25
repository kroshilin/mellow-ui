import { html, fixture, expect } from '@open-wc/testing'
import type { MellowBadge } from './badge.js'
import './badge.js'

describe('mellow-badge', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowBadge>(html`<mellow-badge>Status</mellow-badge>`)
    expect(el).to.exist
    expect(el.variant).to.equal('default')
    expect(el.size).to.equal('s')
  })

  it('renders slot content', async () => {
    const el = await fixture<MellowBadge>(html`<mellow-badge>Hello World</mellow-badge>`)
    expect(el.textContent).to.equal('Hello World')
  })

  it('supports default variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="default">Default</mellow-badge>`
    )
    expect(el.variant).to.equal('default')
    expect(el.getAttribute('variant')).to.equal('default')
  })

  it('supports secondary variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="secondary">Secondary</mellow-badge>`
    )
    expect(el.variant).to.equal('secondary')
    expect(el.getAttribute('variant')).to.equal('secondary')
  })

  it('supports accent variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="accent">Accent</mellow-badge>`
    )
    expect(el.variant).to.equal('accent')
    expect(el.getAttribute('variant')).to.equal('accent')
  })

  it('supports success variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="success">Success</mellow-badge>`
    )
    expect(el.variant).to.equal('success')
    expect(el.getAttribute('variant')).to.equal('success')
  })

  it('supports warning variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="warning">Warning</mellow-badge>`
    )
    expect(el.variant).to.equal('warning')
    expect(el.getAttribute('variant')).to.equal('warning')
  })

  it('supports error variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="error">Error</mellow-badge>`
    )
    expect(el.variant).to.equal('error')
    expect(el.getAttribute('variant')).to.equal('error')
  })

  it('supports archive variant', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge variant="archive">Archive</mellow-badge>`
    )
    expect(el.variant).to.equal('archive')
    expect(el.getAttribute('variant')).to.equal('archive')
  })

  it('reflects size s attribute', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge size="s">Small</mellow-badge>`
    )
    expect(el.size).to.equal('s')
    expect(el.getAttribute('size')).to.equal('s')
  })

  it('reflects size m attribute', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge size="m">Medium</mellow-badge>`
    )
    expect(el.size).to.equal('m')
    expect(el.getAttribute('size')).to.equal('m')
  })

  it('renders icon-start slot', async () => {
    const el = await fixture<MellowBadge>(html`
      <mellow-badge>
        <span slot="icon-start">IC</span>
        Status
      </mellow-badge>
    `)
    const slot = el.shadowRoot!.querySelector('slot[name="icon-start"]') as HTMLSlotElement
    expect(slot).to.exist
    expect(slot.assignedElements()).to.have.lengthOf(1)
  })

  it('renders icon-end slot', async () => {
    const el = await fixture<MellowBadge>(html`
      <mellow-badge>
        Status
        <span slot="icon-end">IC</span>
      </mellow-badge>
    `)
    const slot = el.shadowRoot!.querySelector('slot[name="icon-end"]') as HTMLSlotElement
    expect(slot).to.exist
    expect(slot.assignedElements()).to.have.lengthOf(1)
  })

  it('is accessible', async () => {
    const el = await fixture<MellowBadge>(
      html`<mellow-badge>Accessible badge</mellow-badge>`
    )
    await expect(el).to.be.accessible()
  })
})
