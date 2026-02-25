import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowAlert } from './alert.js'
import './alert.js'

describe('mellow-alert', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Message</mellow-alert>`)
    expect(el).to.exist
    expect(el.variant).to.equal('info')
    expect(el.dismissible).to.equal(false)
  })

  it('reflects info variant', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert variant="info">Info</mellow-alert>`)
    expect(el.getAttribute('variant')).to.equal('info')
  })

  it('reflects accent variant', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert variant="accent">Accent</mellow-alert>`)
    expect(el.getAttribute('variant')).to.equal('accent')
  })

  it('reflects danger variant', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert variant="danger">Danger</mellow-alert>`)
    expect(el.getAttribute('variant')).to.equal('danger')
  })

  it('reflects warning variant', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert variant="warning">Warning</mellow-alert>`)
    expect(el.getAttribute('variant')).to.equal('warning')
  })

  it('reflects success variant', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert variant="success">Success</mellow-alert>`)
    expect(el.getAttribute('variant')).to.equal('success')
  })

  it('has role="alert" on the alert div', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Message</mellow-alert>`)
    const alertDiv = el.shadowRoot!.querySelector('[role="alert"]')
    expect(alertDiv).to.exist
  })

  it('renders slotted content', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Hello World</mellow-alert>`)
    const slot = el.shadowRoot!.querySelector('slot:not([name])')
    expect(slot).to.exist
  })

  it('renders icon slot with default info icon', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Message</mellow-alert>`)
    const iconFrame = el.shadowRoot!.querySelector('.icon-frame')
    expect(iconFrame).to.exist
    const svg = iconFrame!.querySelector('svg')
    expect(svg).to.exist
  })

  it('renders custom icon via slot', async () => {
    const el = await fixture<MellowAlert>(html`
      <mellow-alert>
        <span slot="icon">!</span>
        Message
      </mellow-alert>
    `)
    const iconSlot = el.shadowRoot!.querySelector('slot[name="icon"]') as HTMLSlotElement
    expect(iconSlot).to.exist
  })

  it('renders subtitle slot', async () => {
    const el = await fixture<MellowAlert>(html`
      <mellow-alert>
        Title text
        <span slot="subtitle">Subtitle text</span>
      </mellow-alert>
    `)
    const subtitleSlot = el.shadowRoot!.querySelector('slot[name="subtitle"]') as HTMLSlotElement
    expect(subtitleSlot).to.exist
  })

  it('does not show dismiss button by default', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Message</mellow-alert>`)
    const btn = el.shadowRoot!.querySelector('.dismiss-btn')
    expect(btn).to.not.exist
  })

  it('shows dismiss button when dismissible', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert dismissible>Message</mellow-alert>`)
    const btn = el.shadowRoot!.querySelector('.dismiss-btn')
    expect(btn).to.exist
  })

  it('fires mellow-dismiss event on dismiss click', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert dismissible>Message</mellow-alert>`)
    const btn = el.shadowRoot!.querySelector('.dismiss-btn') as HTMLButtonElement
    setTimeout(() => btn.click())
    const event = await oneEvent(el, 'mellow-dismiss')
    expect(event).to.exist
    expect(event.bubbles).to.be.true
    expect(event.composed).to.be.true
  })

  it('hides after dismiss', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert dismissible>Message</mellow-alert>`)
    const btn = el.shadowRoot!.querySelector('.dismiss-btn') as HTMLButtonElement
    btn.click()
    await el.updateComplete
    const alertDiv = el.shadowRoot!.querySelector('.alert')
    expect(alertDiv).to.not.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowAlert>(html`<mellow-alert>Accessible alert</mellow-alert>`)
    await expect(el).to.be.accessible()
  })
})
