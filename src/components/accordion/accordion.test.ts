import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowAccordion } from './accordion.js'
import type { MellowAccordionItem } from './accordion-item.js'
import './accordion.js'
import './accordion-item.js'

describe('mellow-accordion-item', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    expect(el).to.exist
    expect(el.open).to.equal(false)
    expect(el.disabled).to.equal(false)
    expect(el.header).to.equal('Section')
  })

  it('is closed by default', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    expect(el.open).to.equal(false)
    expect(el.hasAttribute('open')).to.be.false
  })

  it('opens on header click', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    button.click()
    expect(el.open).to.equal(true)
  })

  it('shows content when open', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section" open>Content</mellow-accordion-item>`
    )
    await el.updateComplete
    expect(el.hasAttribute('open')).to.be.true
    const wrapper = el.shadowRoot!.querySelector('.content-wrapper') as HTMLElement
    expect(wrapper).to.exist
  })

  it('fires mellow-toggle event on click', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    setTimeout(() => button.click())
    const event = await oneEvent(el, 'mellow-toggle')
    expect(event).to.exist
    expect((event as CustomEvent).detail.open).to.equal(true)
  })

  it('does not toggle when disabled', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section" disabled>Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    button.click()
    expect(el.open).to.equal(false)
  })

  it('sets aria-expanded on the header button', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    expect(button.getAttribute('aria-expanded')).to.equal('false')
    button.click()
    await el.updateComplete
    expect(button.getAttribute('aria-expanded')).to.equal('true')
  })

  it('toggles on Enter key', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(el.open).to.equal(true)
  })

  it('toggles on Space key', async () => {
    const el = await fixture<MellowAccordionItem>(
      html`<mellow-accordion-item header="Section">Content</mellow-accordion-item>`
    )
    const button = el.shadowRoot!.querySelector('button')!
    button.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    expect(el.open).to.equal(true)
  })
})

describe('mellow-accordion', () => {
  it('renders accordion items via slot', async () => {
    const el = await fixture<MellowAccordion>(html`
      <mellow-accordion>
        <mellow-accordion-item header="One">Content 1</mellow-accordion-item>
        <mellow-accordion-item header="Two">Content 2</mellow-accordion-item>
      </mellow-accordion>
    `)
    const items = el.querySelectorAll('mellow-accordion-item')
    expect(items.length).to.equal(2)
  })

  it('single mode closes others when one opens', async () => {
    const el = await fixture<MellowAccordion>(html`
      <mellow-accordion>
        <mellow-accordion-item header="One" open>Content 1</mellow-accordion-item>
        <mellow-accordion-item header="Two">Content 2</mellow-accordion-item>
      </mellow-accordion>
    `)
    const items = el.querySelectorAll('mellow-accordion-item')
    const secondButton = items[1].shadowRoot!.querySelector('button')!
    secondButton.click()
    await items[1].updateComplete
    expect(items[0].open).to.equal(false)
    expect(items[1].open).to.equal(true)
  })

  it('multiple mode allows multiple items open', async () => {
    const el = await fixture<MellowAccordion>(html`
      <mellow-accordion multiple>
        <mellow-accordion-item header="One" open>Content 1</mellow-accordion-item>
        <mellow-accordion-item header="Two">Content 2</mellow-accordion-item>
      </mellow-accordion>
    `)
    const items = el.querySelectorAll('mellow-accordion-item')
    const secondButton = items[1].shadowRoot!.querySelector('button')!
    secondButton.click()
    await items[1].updateComplete
    expect(items[0].open).to.equal(true)
    expect(items[1].open).to.equal(true)
  })

  it('is accessible', async () => {
    const el = await fixture<MellowAccordion>(html`
      <mellow-accordion>
        <mellow-accordion-item header="Section One">Content 1</mellow-accordion-item>
        <mellow-accordion-item header="Section Two">Content 2</mellow-accordion-item>
      </mellow-accordion>
    `)
    await expect(el).to.be.accessible()
  })
})
