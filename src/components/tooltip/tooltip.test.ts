import { html, fixture, expect, aTimeout } from '@open-wc/testing'
import type { MellowTooltip } from './tooltip.js'
import './tooltip.js'

describe('mellow-tooltip', () => {
  it('renders the trigger slot content', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    const slot = el.shadowRoot!.querySelector('slot') as HTMLSlotElement
    expect(slot).to.exist
    const assigned = slot.assignedElements()
    expect(assigned.length).to.equal(1)
    expect(assigned[0].textContent).to.equal('Hover me')
  })

  it('has tooltip hidden by default', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip).to.exist
    expect(tooltip.classList.contains('visible')).to.be.false
  })

  it('shows the tooltip on mouseenter after delay', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    el.dispatchEvent(new MouseEvent('mouseenter'))
    await aTimeout(250)
    await el.updateComplete
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('visible')).to.be.true
  })

  it('hides the tooltip on mouseleave', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    el.dispatchEvent(new MouseEvent('mouseenter'))
    await aTimeout(250)
    await el.updateComplete
    el.dispatchEvent(new MouseEvent('mouseleave'))
    await el.updateComplete
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('visible')).to.be.false
  })

  it('has role="tooltip" on the tooltip element', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]')
    expect(tooltip).to.exist
  })

  it('reflects the placement attribute', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint" placement="bottom"><button>Hover me</button></mellow-tooltip>`
    )
    expect(el.placement).to.equal('bottom')
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('bottom')).to.be.true
  })

  it('renders the content attribute as tooltip title text', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Helpful hint"><button>Hover me</button></mellow-tooltip>`
    )
    const title = el.shadowRoot!.querySelector('.tooltip__title') as HTMLElement
    expect(title).to.exist
    expect(title.textContent).to.equal('Helpful hint')
  })

  it('sets aria-describedby on the host matching the tooltip id', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    const describedby = el.getAttribute('aria-describedby')
    expect(describedby).to.exist
    const tooltip = el.shadowRoot!.querySelector(`#${describedby}`)
    expect(tooltip).to.exist
    expect(tooltip!.getAttribute('role')).to.equal('tooltip')
  })

  it('renders subtitle when subtitle attribute is provided', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Title" subtitle="Description text"><button>Hover me</button></mellow-tooltip>`
    )
    const subtitle = el.shadowRoot!.querySelector('.tooltip__subtitle') as HTMLElement
    expect(subtitle).to.exist
    expect(subtitle.textContent).to.equal('Description text')
  })

  it('does not render subtitle when subtitle is empty', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Title"><button>Hover me</button></mellow-tooltip>`
    )
    const subtitle = el.shadowRoot!.querySelector('.tooltip__subtitle')
    expect(subtitle).to.not.exist
  })

  it('renders an arrow element', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    const arrow = el.shadowRoot!.querySelector('.tooltip__arrow')
    expect(arrow).to.exist
  })

  it('supports left placement', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint" placement="left"><button>Hover me</button></mellow-tooltip>`
    )
    expect(el.placement).to.equal('left')
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('left')).to.be.true
  })

  it('supports right placement', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint" placement="right"><button>Hover me</button></mellow-tooltip>`
    )
    expect(el.placement).to.equal('right')
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('right')).to.be.true
  })

  it('hides the tooltip when Escape key is pressed', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    el.dispatchEvent(new MouseEvent('mouseenter'))
    await aTimeout(250)
    await el.updateComplete
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('visible')).to.be.true

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await el.updateComplete
    expect(tooltip.classList.contains('visible')).to.be.false
  })

  it('shows tooltip on focusin and hides on focusout', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    el.dispatchEvent(new FocusEvent('focusin'))
    await aTimeout(250)
    await el.updateComplete
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('visible')).to.be.true

    el.dispatchEvent(new FocusEvent('focusout'))
    await el.updateComplete
    expect(tooltip.classList.contains('visible')).to.be.false
  })

  it('reflects subtitle attribute on the host element', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Title" subtitle="Sub"><button>Hover me</button></mellow-tooltip>`
    )
    expect(el.hasAttribute('subtitle')).to.be.true
    expect(el.getAttribute('subtitle')).to.equal('Sub')
  })

  it('uses default top placement', async () => {
    const el = await fixture<MellowTooltip>(
      html`<mellow-tooltip content="Hint"><button>Hover me</button></mellow-tooltip>`
    )
    expect(el.placement).to.equal('top')
    const tooltip = el.shadowRoot!.querySelector('[role="tooltip"]') as HTMLElement
    expect(tooltip.classList.contains('top')).to.be.true
  })
})
