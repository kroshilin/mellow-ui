import { html, fixture, expect } from '@open-wc/testing'
import type { MellowStep } from './step.js'
import './step.js'

describe('mellow-step', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowStep>(html`<mellow-step></mellow-step>`)
    expect(el).to.exist
    expect(el.state).to.equal('further')
    expect(el.size).to.equal('desktop')
    expect(el.title).to.equal('')
    expect(el.subtitle).to.equal('')
    expect(el.showLine).to.be.true
  })

  it('renders title and subtitle when provided', async () => {
    const el = await fixture<MellowStep>(html`
      <mellow-step title="Payment" subtitle="Enter payment details"></mellow-step>
    `)
    const title = el.shadowRoot!.querySelector('.title')
    const subtitle = el.shadowRoot!.querySelector('.subtitle')
    expect(title).to.exist
    expect(title!.textContent).to.equal('Payment')
    expect(subtitle).to.exist
    expect(subtitle!.textContent).to.equal('Enter payment details')
  })

  it('does not render title or subtitle when empty', async () => {
    const el = await fixture<MellowStep>(html`<mellow-step></mellow-step>`)
    const title = el.shadowRoot!.querySelector('.title')
    const subtitle = el.shadowRoot!.querySelector('.subtitle')
    expect(title).to.not.exist
    expect(subtitle).to.not.exist
  })

  it('renders connecting line by default', async () => {
    const el = await fixture<MellowStep>(html`<mellow-step></mellow-step>`)
    const line = el.shadowRoot!.querySelector('.line')
    expect(line).to.exist
  })

  it('hides connecting line when show-line is false', async () => {
    const el = await fixture<MellowStep>(html`<mellow-step .showLine=${false}></mellow-step>`)
    const line = el.shadowRoot!.querySelector('.line')
    expect(line).to.not.exist
  })

  it('renders a default icon', async () => {
    const el = await fixture<MellowStep>(html`<mellow-step state="completed"></mellow-step>`)
    const icon = el.shadowRoot!.querySelector('.icon svg')
    expect(icon).to.exist
  })

  it('reflects state attribute', async () => {
    const completed = await fixture<MellowStep>(html`<mellow-step state="completed"></mellow-step>`)
    expect(completed.getAttribute('state')).to.equal('completed')

    const current = await fixture<MellowStep>(html`<mellow-step state="current"></mellow-step>`)
    expect(current.getAttribute('state')).to.equal('current')

    const further = await fixture<MellowStep>(html`<mellow-step state="further"></mellow-step>`)
    expect(further.getAttribute('state')).to.equal('further')
  })

  it('reflects size attribute', async () => {
    const desktop = await fixture<MellowStep>(html`<mellow-step size="desktop"></mellow-step>`)
    expect(desktop.getAttribute('size')).to.equal('desktop')

    const mobile = await fixture<MellowStep>(html`<mellow-step size="mobile"></mellow-step>`)
    expect(mobile.getAttribute('size')).to.equal('mobile')
  })

  it('accepts custom icon via slot', async () => {
    const el = await fixture<MellowStep>(html`
      <mellow-step>
        <span slot="icon">custom</span>
      </mellow-step>
    `)
    const slotted = el.querySelector('[slot="icon"]')
    expect(slotted).to.exist
    expect(slotted!.textContent).to.equal('custom')
  })
})
