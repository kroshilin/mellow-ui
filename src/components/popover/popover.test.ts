import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowPopover } from './popover.js'
import './popover.js'

describe('mellow-popover', () => {
  it('is hidden by default', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    expect(el.open).to.equal(false)
    const content = el.shadowRoot!.querySelector('.popover-content')!
    expect(content.classList.contains('open')).to.be.false
  })

  it('opens on trigger click', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.open).to.equal(true)
    const content = el.shadowRoot!.querySelector('.popover-content')!
    expect(content.classList.contains('open')).to.be.true
  })

  it('closes on second trigger click', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.open).to.equal(true)
    trigger.click()
    await el.updateComplete
    expect(el.open).to.equal(false)
  })

  it('reflects placement attribute', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover placement="top">
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    expect(el.placement).to.equal('top')
    expect(el.getAttribute('placement')).to.equal('top')
    const content = el.shadowRoot!.querySelector('.popover-content')!
    expect(content.classList.contains('top')).to.be.true
  })

  it('closes on outside click', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.open).to.equal(true)
    document.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await el.updateComplete
    expect(el.open).to.equal(false)
  })

  it('opens on hover when trigger is hover', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover trigger="hover">
        <button slot="trigger">Hover me</button>
        <span>Content</span>
      </mellow-popover>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement
    trigger.dispatchEvent(new MouseEvent('mouseenter'))
    await el.updateComplete
    expect(el.open).to.equal(true)
    trigger.dispatchEvent(new MouseEvent('mouseleave'))
    await el.updateComplete
    expect(el.open).to.equal(false)
  })

  it('renders content slot', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Popover body</span>
      </mellow-popover>
    `)
    const defaultSlot = el.shadowRoot!.querySelector('.popover-content slot:not([name])') as HTMLSlotElement
    expect(defaultSlot).to.exist
  })

  it('fires mellow-toggle event on open', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open</button>
        <span>Content</span>
      </mellow-popover>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger') as HTMLElement
    setTimeout(() => trigger.click())
    const event = await oneEvent(el, 'mellow-toggle')
    expect(event).to.exist
    expect(event.detail.open).to.equal(true)
  })

  it('is accessible', async () => {
    const el = await fixture<MellowPopover>(html`
      <mellow-popover>
        <button slot="trigger">Open popover</button>
        <span>Popover content</span>
      </mellow-popover>
    `)
    await expect(el).to.be.accessible()
  })
})
