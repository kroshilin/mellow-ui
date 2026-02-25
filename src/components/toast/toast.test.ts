import { html, fixture, expect, oneEvent, aTimeout } from '@open-wc/testing'
import { MellowToast } from './toast.js'

describe('mellow-toast', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Hello"></mellow-toast>`)
    expect(el).to.exist
    expect(el.variant).to.equal('info')
    expect(el.message).to.equal('Hello')
    expect(el.duration).to.equal(5000)
  })

  it('renders the message text', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Test message"></mellow-toast>`)
    const messageEl = el.shadowRoot!.querySelector('.message')
    expect(messageEl).to.exist
    expect(messageEl!.textContent).to.equal('Test message')
  })

  it('renders a default icon', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="With icon"></mellow-toast>`)
    const iconFrame = el.shadowRoot!.querySelector('.icon-frame')
    expect(iconFrame).to.exist
    const svgEl = iconFrame!.querySelector('svg')
    expect(svgEl).to.exist
  })

  it('provides an icon slot', async () => {
    const el = await fixture<MellowToast>(html`
      <mellow-toast message="Custom icon">
        <span slot="icon">*</span>
      </mellow-toast>
    `)
    const slot = el.shadowRoot!.querySelector('slot[name="icon"]') as HTMLSlotElement
    expect(slot).to.exist
    const assigned = slot.assignedNodes({ flatten: false })
    expect(assigned.length).to.be.greaterThan(0)
  })

  it('reflects info variant', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast variant="info" message="Info"></mellow-toast>`)
    expect(el.variant).to.equal('info')
    expect(el.getAttribute('variant')).to.equal('info')
  })

  it('reflects accent variant', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast variant="accent" message="Accent"></mellow-toast>`)
    expect(el.variant).to.equal('accent')
    expect(el.getAttribute('variant')).to.equal('accent')
  })

  it('reflects danger variant', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast variant="danger" message="Danger"></mellow-toast>`)
    expect(el.variant).to.equal('danger')
    expect(el.getAttribute('variant')).to.equal('danger')
  })

  it('reflects warning variant', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast variant="warning" message="Warning"></mellow-toast>`)
    expect(el.variant).to.equal('warning')
    expect(el.getAttribute('variant')).to.equal('warning')
  })

  it('reflects success variant', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast variant="success" message="Success"></mellow-toast>`)
    expect(el.variant).to.equal('success')
    expect(el.getAttribute('variant')).to.equal('success')
  })

  it('has role="status" and aria-live="polite"', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Accessible"></mellow-toast>`)
    const toastDiv = el.shadowRoot!.querySelector('[role="status"]')
    expect(toastDiv).to.exist
    expect(toastDiv!.getAttribute('aria-live')).to.equal('polite')
  })

  it('shows a close button', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Closable"></mellow-toast>`)
    const btn = el.shadowRoot!.querySelector('.close-btn')
    expect(btn).to.exist
    expect(btn!.getAttribute('aria-label')).to.equal('Close')
  })

  it('fires mellow-dismiss on close click', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Dismiss me" duration="0"></mellow-toast>`)
    const btn = el.shadowRoot!.querySelector('.close-btn') as HTMLButtonElement
    setTimeout(() => btn.click())
    const event = await oneEvent(el, 'mellow-dismiss')
    expect(event).to.exist
    expect(event.bubbles).to.be.true
    expect(event.composed).to.be.true
  })

  it('auto-dismisses after duration', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Auto" duration="100"></mellow-toast>`)
    expect(el.shadowRoot!.querySelector('.toast')).to.exist
    await aTimeout(350)
    expect(el.shadowRoot!.querySelector('.toast')).to.not.exist
  })

  it('does not auto-dismiss when duration is 0', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Persistent" duration="0"></mellow-toast>`)
    await aTimeout(200)
    expect(el.shadowRoot!.querySelector('.toast')).to.exist
  })

  it('creates element via static show method', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const toast = MellowToast.show({
      message: 'Static toast',
      variant: 'success',
      duration: 0,
      container,
    })

    expect(toast).to.be.instanceOf(MellowToast)
    expect(toast.message).to.equal('Static toast')
    expect(toast.variant).to.equal('success')
    expect(container.querySelector('mellow-toast')).to.equal(toast)

    toast.remove()
    container.remove()
  })

  it('is accessible', async () => {
    const el = await fixture<MellowToast>(html`<mellow-toast message="Accessible toast"></mellow-toast>`)
    await expect(el).to.be.accessible({ ignoredRules: ['color-contrast'] })
  })
})
