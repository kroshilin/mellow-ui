import { html, fixture, expect } from '@open-wc/testing'
import type { MellowCard } from './card.js'
import './card.js'

describe('mellow-card', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card>Content</mellow-card>`)
    expect(el).to.exist
    expect(el.variant).to.equal('elevated')
    expect(el.size).to.equal('compact')
    expect(el.disabled).to.equal(false)
  })

  it('renders content in default slot', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card>Hello world</mellow-card>`)
    const slot = el.shadowRoot!.querySelector('slot:not([name])') as HTMLSlotElement
    expect(slot).to.exist
  })

  it('reflects elevated variant', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card variant="elevated">Content</mellow-card>`)
    expect(el.variant).to.equal('elevated')
    expect(el.getAttribute('variant')).to.equal('elevated')
  })

  it('reflects outlined variant', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card variant="outlined">Content</mellow-card>`)
    expect(el.variant).to.equal('outlined')
    expect(el.getAttribute('variant')).to.equal('outlined')
  })

  it('reflects filled variant', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card variant="filled">Content</mellow-card>`)
    expect(el.variant).to.equal('filled')
    expect(el.getAttribute('variant')).to.equal('filled')
  })

  it('supports compact size', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card size="compact">Content</mellow-card>`)
    expect(el.size).to.equal('compact')
    expect(el.getAttribute('size')).to.equal('compact')
  })

  it('supports large size', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card size="large">Content</mellow-card>`)
    expect(el.size).to.equal('large')
    expect(el.getAttribute('size')).to.equal('large')
  })

  it('renders heading when provided', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card heading="Title">Content</mellow-card>`)
    const title = el.shadowRoot!.querySelector('.header-title')
    expect(title).to.exist
    expect(title!.textContent).to.equal('Title')
  })

  it('renders subtitle when provided', async () => {
    const el = await fixture<MellowCard>(
      html`<mellow-card heading="Title" subtitle="Sub">Content</mellow-card>`
    )
    const subtitle = el.shadowRoot!.querySelector('.header-subtitle')
    expect(subtitle).to.exist
    expect(subtitle!.textContent).to.equal('Sub')
  })

  it('does not render header when heading and subtitle are empty', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card>Content</mellow-card>`)
    const header = el.shadowRoot!.querySelector('.header')
    expect(header).to.not.exist
  })

  it('renders icon slot within header', async () => {
    const el = await fixture<MellowCard>(
      html`<mellow-card heading="Title"><span slot="icon">I</span>Body</mellow-card>`
    )
    const slot = el.shadowRoot!.querySelector('slot[name="icon"]') as HTMLSlotElement
    expect(slot).to.exist
  })

  it('renders actions slot within header', async () => {
    const el = await fixture<MellowCard>(
      html`<mellow-card heading="Title"><span slot="actions">Act</span>Body</mellow-card>`
    )
    const slot = el.shadowRoot!.querySelector('slot[name="actions"]') as HTMLSlotElement
    expect(slot).to.exist
  })

  it('reflects disabled attribute', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card disabled>Content</mellow-card>`)
    expect(el.disabled).to.equal(true)
    expect(el.hasAttribute('disabled')).to.be.true
  })

  it('has region role for accessibility', async () => {
    const el = await fixture<MellowCard>(html`<mellow-card>Content</mellow-card>`)
    const card = el.shadowRoot!.querySelector('.card')
    expect(card!.getAttribute('role')).to.equal('region')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowCard>(
      html`<mellow-card heading="Card title">Card content</mellow-card>`
    )
    await expect(el).to.be.accessible()
  })
})
