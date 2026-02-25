import { html, fixture, expect } from '@open-wc/testing'
import type { MellowProgress } from './progress.js'
import './progress.js'

describe('mellow-progress', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress></mellow-progress>`)
    expect(el).to.exist
    expect(el.value).to.equal(0)
    expect(el.max).to.equal(100)
    expect(el.size).to.equal('md')
    expect(el.label).to.equal('')
  })

  it('sets bar width based on value', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="50"></mellow-progress>`)
    const bar = el.shadowRoot!.querySelector('.bar') as HTMLElement
    expect(bar.style.width).to.equal('50%')
  })

  it('supports custom max value', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="25" max="50"></mellow-progress>`)
    const bar = el.shadowRoot!.querySelector('.bar') as HTMLElement
    expect(bar.style.width).to.equal('50%')
  })

  it('clamps percentage between 0 and 100', async () => {
    const over = await fixture<MellowProgress>(html`<mellow-progress value="200" max="100"></mellow-progress>`)
    const overBar = over.shadowRoot!.querySelector('.bar') as HTMLElement
    expect(overBar.style.width).to.equal('100%')

    const under = await fixture<MellowProgress>(html`<mellow-progress value="-10" max="100"></mellow-progress>`)
    const underBar = under.shadowRoot!.querySelector('.bar') as HTMLElement
    expect(underBar.style.width).to.equal('0%')
  })

  it('has role="progressbar" on wrapper', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="30"></mellow-progress>`)
    const wrapper = el.shadowRoot!.querySelector('[role="progressbar"]')
    expect(wrapper).to.exist
  })

  it('sets aria-valuenow to current value', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="42"></mellow-progress>`)
    const wrapper = el.shadowRoot!.querySelector('[role="progressbar"]')!
    expect(wrapper.getAttribute('aria-valuenow')).to.equal('42')
    expect(wrapper.getAttribute('aria-valuemin')).to.equal('0')
    expect(wrapper.getAttribute('aria-valuemax')).to.equal('100')
  })

  it('renders label with percentage text', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="75" label="Progress"></mellow-progress>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.contain('Progress')
    expect(label!.textContent).to.contain('75%')
  })

  it('does not render label when not provided', async () => {
    const el = await fixture<MellowProgress>(html`<mellow-progress value="50"></mellow-progress>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.not.exist
  })

  it('reflects size attribute for all sizes', async () => {
    const sm = await fixture<MellowProgress>(html`<mellow-progress size="sm"></mellow-progress>`)
    expect(sm.getAttribute('size')).to.equal('sm')

    const md = await fixture<MellowProgress>(html`<mellow-progress size="md"></mellow-progress>`)
    expect(md.getAttribute('size')).to.equal('md')

    const lg = await fixture<MellowProgress>(html`<mellow-progress size="lg"></mellow-progress>`)
    expect(lg.getAttribute('size')).to.equal('lg')
  })
})
