import { html, fixture, expect } from '@open-wc/testing'
import type { MellowStepper } from './stepper.js'
import './stepper.js'

describe('mellow-stepper', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper></mellow-stepper>`)
    expect(el).to.exist
    expect(el.current).to.equal(0)
    expect(el.totalSteps).to.equal(7)
    expect(el.label).to.equal('')
  })

  it('renders correct number of segments', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="5"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')
    expect(segments.length).to.equal(5)
  })

  it('fills segments up to and including current step', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="5" current="2"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')

    expect(segments[0].hasAttribute('data-filled')).to.be.true
    expect(segments[1].hasAttribute('data-filled')).to.be.true
    expect(segments[2].hasAttribute('data-filled')).to.be.true
    expect(segments[3].hasAttribute('data-filled')).to.be.false
    expect(segments[4].hasAttribute('data-filled')).to.be.false
  })

  it('fills all segments when current equals last step', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="4" current="3"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')
    for (const seg of segments) {
      expect(seg.hasAttribute('data-filled')).to.be.true
    }
  })

  it('fills no segments beyond first when current is 0', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="4" current="0"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')

    expect(segments[0].hasAttribute('data-filled')).to.be.true
    expect(segments[1].hasAttribute('data-filled')).to.be.false
    expect(segments[2].hasAttribute('data-filled')).to.be.false
    expect(segments[3].hasAttribute('data-filled')).to.be.false
  })

  it('clamps current to valid range', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="3" current="10"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')
    expect(segments.length).to.equal(3)
    for (const seg of segments) {
      expect(seg.hasAttribute('data-filled')).to.be.true
    }
  })

  it('enforces minimum of 2 total steps', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="1"></mellow-stepper>`)
    const segments = el.shadowRoot!.querySelectorAll('.segment')
    expect(segments.length).to.equal(2)
  })

  it('has role="progressbar" with correct aria attributes', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="5" current="2" label="Checkout"></mellow-stepper>`)
    const wrapper = el.shadowRoot!.querySelector('[role="progressbar"]')!
    expect(wrapper).to.exist
    expect(wrapper.getAttribute('aria-valuenow')).to.equal('2')
    expect(wrapper.getAttribute('aria-valuemin')).to.equal('0')
    expect(wrapper.getAttribute('aria-valuemax')).to.equal('4')
    expect(wrapper.getAttribute('aria-label')).to.equal('Checkout')
  })

  it('reflects current attribute', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper current="3"></mellow-stepper>`)
    expect(el.getAttribute('current')).to.equal('3')
  })

  it('reflects total-steps attribute', async () => {
    const el = await fixture<MellowStepper>(html`<mellow-stepper total-steps="5"></mellow-stepper>`)
    expect(el.getAttribute('total-steps')).to.equal('5')
  })
})
