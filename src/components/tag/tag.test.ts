import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowTag } from './tag.js'
import './tag.js'

describe('mellow-tag', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Tag</mellow-tag>`)
    expect(el).to.exist
    expect(el.size).to.equal('sm')
    expect(el.selected).to.equal(false)
    expect(el.disabled).to.equal(false)
    expect(el.removable).to.equal(false)
  })

  it('renders slotted content', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Hello</mellow-tag>`)
    const slot = el.shadowRoot!.querySelector('slot:not([name])')
    expect(slot).to.exist
  })

  it('reflects sm size', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag size="sm">Small</mellow-tag>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })

  it('reflects md size', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag size="md">Medium</mellow-tag>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('reflects selected attribute', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag selected>Selected</mellow-tag>`)
    expect(el.selected).to.equal(true)
    expect(el.hasAttribute('selected')).to.be.true
  })

  it('reflects disabled attribute', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag disabled>Disabled</mellow-tag>`)
    expect(el.disabled).to.equal(true)
    expect(el.hasAttribute('disabled')).to.be.true
    const btn = el.shadowRoot!.querySelector('.tag') as HTMLButtonElement
    expect(btn.disabled).to.be.true
  })

  it('sets aria-pressed based on selected state', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Tag</mellow-tag>`)
    const btn = el.shadowRoot!.querySelector('.tag') as HTMLButtonElement
    expect(btn.getAttribute('aria-pressed')).to.equal('false')

    el.selected = true
    await el.updateComplete
    expect(btn.getAttribute('aria-pressed')).to.equal('true')
  })

  it('does not show remove button by default', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Tag</mellow-tag>`)
    const btn = el.shadowRoot!.querySelector('.remove-btn')
    expect(btn).to.not.exist
  })

  it('shows remove button when removable', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag removable>Tag</mellow-tag>`)
    const btn = el.shadowRoot!.querySelector('.remove-btn')
    expect(btn).to.exist
  })

  it('fires mellow-remove event on remove click', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag removable>Tag</mellow-tag>`)
    const btn = el.shadowRoot!.querySelector('.remove-btn') as HTMLElement
    setTimeout(() => btn.click())
    const event = await oneEvent(el, 'mellow-remove')
    expect(event).to.exist
    expect(event.bubbles).to.be.true
    expect(event.composed).to.be.true
  })

  it('fires mellow-select event on tag click', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Tag</mellow-tag>`)
    const btn = el.shadowRoot!.querySelector('.tag') as HTMLButtonElement
    setTimeout(() => btn.click())
    const event = await oneEvent(el, 'mellow-select') as CustomEvent
    expect(event).to.exist
    expect(event.detail.selected).to.be.true
  })

  it('does not fire events when disabled', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag disabled removable>Tag</mellow-tag>`)
    let eventFired = false
    el.addEventListener('mellow-remove', () => { eventFired = true })

    const removeBtn = el.shadowRoot!.querySelector('.remove-btn') as HTMLElement
    removeBtn.click()

    await new Promise(resolve => setTimeout(resolve, 50))
    expect(eventFired).to.be.false
  })

  it('renders icon-start slot', async () => {
    const el = await fixture<MellowTag>(html`
      <mellow-tag>
        <span slot="icon-start">IC</span>
        Chips
      </mellow-tag>
    `)
    const slot = el.shadowRoot!.querySelector('slot[name="icon-start"]') as HTMLSlotElement
    expect(slot).to.exist
    expect(slot.assignedElements()).to.have.lengthOf(1)
  })

  it('renders counter slot', async () => {
    const el = await fixture<MellowTag>(html`
      <mellow-tag>
        Chips
        <span slot="counter">99+</span>
      </mellow-tag>
    `)
    const slot = el.shadowRoot!.querySelector('slot[name="counter"]') as HTMLSlotElement
    expect(slot).to.exist
    expect(slot.assignedElements()).to.have.lengthOf(1)
  })

  it('is accessible', async () => {
    const el = await fixture<MellowTag>(html`<mellow-tag>Accessible tag</mellow-tag>`)
    await expect(el).to.be.accessible()
  })
})
