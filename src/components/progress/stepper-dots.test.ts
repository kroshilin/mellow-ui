import { html, fixture, expect } from '@open-wc/testing'
import type { MellowStepperDots } from './stepper-dots.js'
import './stepper-dots.js'

describe('mellow-stepper-dots', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots></mellow-stepper-dots>`)
    expect(el).to.exist
    expect(el.current).to.equal(0)
    expect(el.totalSteps).to.equal(7)
    expect(el.label).to.equal('')
  })

  it('renders correct number of dots', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="5"></mellow-stepper-dots>`)
    const dots = el.shadowRoot!.querySelectorAll('.dot')
    expect(dots.length).to.equal(5)
  })

  it('fills dots up to and including current step', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="5" current="2"></mellow-stepper-dots>`)
    const dots = el.shadowRoot!.querySelectorAll('.dot')

    expect(dots[0].hasAttribute('data-filled')).to.be.true
    expect(dots[1].hasAttribute('data-filled')).to.be.true
    expect(dots[2].hasAttribute('data-filled')).to.be.true
    expect(dots[3].hasAttribute('data-filled')).to.be.false
    expect(dots[4].hasAttribute('data-filled')).to.be.false
  })

  it('fills all dots when current equals last step', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="4" current="3"></mellow-stepper-dots>`)
    const dots = el.shadowRoot!.querySelectorAll('.dot')
    for (const dot of dots) {
      expect(dot.hasAttribute('data-filled')).to.be.true
    }
  })

  it('enforces minimum of 3 total steps', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="1"></mellow-stepper-dots>`)
    const dots = el.shadowRoot!.querySelectorAll('.dot')
    expect(dots.length).to.equal(3)
  })

  it('clamps current to valid range', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="4" current="10"></mellow-stepper-dots>`)
    const dots = el.shadowRoot!.querySelectorAll('.dot')
    expect(dots.length).to.equal(4)
    for (const dot of dots) {
      expect(dot.hasAttribute('data-filled')).to.be.true
    }
  })

  it('has role="progressbar" with correct aria attributes', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="6" current="3" label="Step progress"></mellow-stepper-dots>`)
    const wrapper = el.shadowRoot!.querySelector('[role="progressbar"]')!
    expect(wrapper).to.exist
    expect(wrapper.getAttribute('aria-valuenow')).to.equal('3')
    expect(wrapper.getAttribute('aria-valuemin')).to.equal('0')
    expect(wrapper.getAttribute('aria-valuemax')).to.equal('5')
    expect(wrapper.getAttribute('aria-label')).to.equal('Step progress')
  })

  it('reflects current attribute', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots current="2"></mellow-stepper-dots>`)
    expect(el.getAttribute('current')).to.equal('2')
  })

  it('reflects total-steps attribute', async () => {
    const el = await fixture<MellowStepperDots>(html`<mellow-stepper-dots total-steps="5"></mellow-stepper-dots>`)
    expect(el.getAttribute('total-steps')).to.equal('5')
  })
})
