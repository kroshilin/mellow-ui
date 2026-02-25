import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowDialog } from './dialog.js'
import './dialog.js'

describe('mellow-dialog', () => {
  it('renders with a native dialog element', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    const dialog = el.shadowRoot!.querySelector('dialog')
    expect(dialog).to.exist
  })

  it('is not visible by default', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    const dialog = el.shadowRoot!.querySelector('dialog')!
    expect(dialog.open).to.be.false
  })

  it('opens when open property is set', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    el.open = true
    await el.updateComplete
    const dialog = el.shadowRoot!.querySelector('dialog')!
    expect(dialog.open).to.be.true
  })

  it('supports sm size', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog size="sm"></mellow-dialog>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })

  it('supports md size (default)', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    expect(el.size).to.equal('md')
  })

  it('supports lg size', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog size="lg"></mellow-dialog>`)
    expect(el.size).to.equal('lg')
  })

  it('supports full size', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog size="full"></mellow-dialog>`)
    expect(el.size).to.equal('full')
  })

  it('has role="dialog" on native dialog', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    const dialog = el.shadowRoot!.querySelector('dialog')!
    expect(dialog.getAttribute('role')).to.equal('dialog')
  })

  it('has aria-modal="true" on native dialog', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog></mellow-dialog>`)
    const dialog = el.shadowRoot!.querySelector('dialog')!
    expect(dialog.getAttribute('aria-modal')).to.equal('true')
  })

  it('renders header, body, and footer slots', async () => {
    const el = await fixture<MellowDialog>(html`
      <mellow-dialog>
        <span slot="header">Title</span>
        <p>Body content</p>
        <span slot="footer">Actions</span>
      </mellow-dialog>
    `)
    const headerSlot = el.shadowRoot!.querySelector('slot[name="header"]') as HTMLSlotElement
    const defaultSlot = el.shadowRoot!.querySelector('.body slot:not([name])') as HTMLSlotElement
    const footerSlot = el.shadowRoot!.querySelector('slot[name="footer"]') as HTMLSlotElement
    expect(headerSlot).to.exist
    expect(defaultSlot).to.exist
    expect(footerSlot).to.exist
  })

  it('closes on dismiss button click and fires mellow-close', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog open></mellow-dialog>`)
    await el.updateComplete
    const closeBtn = el.shadowRoot!.querySelector('.close-btn') as HTMLButtonElement
    expect(closeBtn).to.exist
    setTimeout(() => closeBtn.click())
    const event = await oneEvent(el, 'mellow-close')
    expect(event).to.exist
    expect(el.open).to.be.false
  })

  it('fires mellow-close event when closed', async () => {
    const el = await fixture<MellowDialog>(html`<mellow-dialog open></mellow-dialog>`)
    await el.updateComplete
    setTimeout(() => {
      const closeBtn = el.shadowRoot!.querySelector('.close-btn') as HTMLButtonElement
      closeBtn.click()
    })
    const event = await oneEvent(el, 'mellow-close')
    expect(event).to.exist
  })

  it('is accessible when open', async () => {
    const el = await fixture<MellowDialog>(html`
      <mellow-dialog open>
        <span slot="header">Accessible Dialog</span>
        <p>Content</p>
      </mellow-dialog>
    `)
    await el.updateComplete
    await expect(el).to.be.accessible({
      ignoredRules: ['aria-allowed-role', 'aria-dialog-name'],
    })
  })
})
