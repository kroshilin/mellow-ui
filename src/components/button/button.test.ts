import { html, fixture, expect } from '@open-wc/testing'
import type { MellowButton } from './button.js'
import './button.js'

describe('mellow-button', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Click me</mellow-button>`)
    expect(el).to.exist
    expect(el.variant).to.equal('primary')
    expect(el.size).to.equal('md')
    expect(el.disabled).to.equal(false)
    expect(el.loading).to.equal(false)
  })

  it('renders a native button in shadow DOM', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Hello</mellow-button>`)
    const button = el.shadowRoot!.querySelector('button')!
    expect(button).to.exist
  })

  it('reflects variant attribute', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button variant="secondary">Test</mellow-button>`)
    expect(el.variant).to.equal('secondary')
  })

  it('supports brand variant', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button variant="brand">Test</mellow-button>`)
    expect(el.variant).to.equal('brand')
  })

  it('supports link variant', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button variant="link">Test</mellow-button>`)
    expect(el.variant).to.equal('link')
  })

  it('reflects xs size attribute', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button size="xs">Test</mellow-button>`)
    expect(el.size).to.equal('xs')
  })

  it('reflects xl size attribute', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button size="xl">Test</mellow-button>`)
    expect(el.size).to.equal('xl')
  })

  it('disables the native button when disabled', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button disabled>Test</mellow-button>`)
    const button = el.shadowRoot!.querySelector('button')!
    expect(button.disabled).to.be.true
  })

  it('does not emit click when disabled', async () => {
    let clicked = false
    const el = await fixture<MellowButton>(
      html`<mellow-button disabled @click=${() => { clicked = true }}>Test</mellow-button>`
    )
    el.click()
    expect(clicked).to.be.false
  })

  it('shows loading spinner when loading', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button loading>Test</mellow-button>`)
    const spinner = el.shadowRoot!.querySelector('.spinner')
    expect(spinner).to.exist
  })

  it('hides label content when loading', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button loading>Test</mellow-button>`)
    const content = el.shadowRoot!.querySelector('.content') as HTMLElement
    expect(content.style.visibility).to.equal('hidden')
  })

  it('disables native button when loading', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button loading>Test</mellow-button>`)
    const button = el.shadowRoot!.querySelector('button')!
    expect(button.disabled).to.be.true
  })

  it('renders leading icon slot', async () => {
    const el = await fixture<MellowButton>(
      html`<mellow-button><span slot="icon-start">+</span>Button</mellow-button>`
    )
    const slot = el.shadowRoot!.querySelector('slot[name="icon-start"]') as HTMLSlotElement
    expect(slot).to.exist
  })

  it('renders trailing icon slot', async () => {
    const el = await fixture<MellowButton>(
      html`<mellow-button><span slot="icon-end">→</span>Button</mellow-button>`
    )
    const slot = el.shadowRoot!.querySelector('slot[name="icon-end"]') as HTMLSlotElement
    expect(slot).to.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowButton>(html`<mellow-button>Accessible</mellow-button>`)
    await expect(el).to.be.accessible()
  })
})
