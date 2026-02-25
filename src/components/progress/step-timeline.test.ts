import { html, fixture, expect } from '@open-wc/testing'
import type { MellowStepTimeline } from './step-timeline.js'
import './step-timeline.js'

describe('mellow-step-timeline', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowStepTimeline>(html`<mellow-step-timeline></mellow-step-timeline>`)
    expect(el).to.exist
    expect(el.direction).to.equal('horizontal')
    expect(el.position).to.equal('universal')
    expect(el.title).to.equal('')
    expect(el.subtitle).to.equal('')
  })

  it('renders title and subtitle when provided', async () => {
    const el = await fixture<MellowStepTimeline>(html`
      <mellow-step-timeline title="Step 1" subtitle="Description"></mellow-step-timeline>
    `)
    const title = el.shadowRoot!.querySelector('.title')
    const subtitle = el.shadowRoot!.querySelector('.subtitle')
    expect(title).to.exist
    expect(title!.textContent).to.equal('Step 1')
    expect(subtitle).to.exist
    expect(subtitle!.textContent).to.equal('Description')
  })

  it('does not render title or subtitle when empty', async () => {
    const el = await fixture<MellowStepTimeline>(html`<mellow-step-timeline></mellow-step-timeline>`)
    const title = el.shadowRoot!.querySelector('.title')
    const subtitle = el.shadowRoot!.querySelector('.subtitle')
    expect(title).to.not.exist
    expect(subtitle).to.not.exist
  })

  it('renders dot divider', async () => {
    const el = await fixture<MellowStepTimeline>(html`<mellow-step-timeline></mellow-step-timeline>`)
    const dot = el.shadowRoot!.querySelector('.dot')
    expect(dot).to.exist
  })

  it('renders connectors in vertical mode', async () => {
    const el = await fixture<MellowStepTimeline>(html`
      <mellow-step-timeline direction="vertical" position="middle" title="Mid"></mellow-step-timeline>
    `)
    const before = el.shadowRoot!.querySelector('.connector-before')
    const after = el.shadowRoot!.querySelector('.connector-after')
    expect(before).to.exist
    expect(after).to.exist
  })

  it('does not render connectors in horizontal mode', async () => {
    const el = await fixture<MellowStepTimeline>(html`
      <mellow-step-timeline direction="horizontal" title="Step"></mellow-step-timeline>
    `)
    const before = el.shadowRoot!.querySelector('.connector-before')
    const after = el.shadowRoot!.querySelector('.connector-after')
    expect(before).to.not.exist
    expect(after).to.not.exist
  })

  it('reflects direction attribute', async () => {
    const h = await fixture<MellowStepTimeline>(html`<mellow-step-timeline direction="horizontal"></mellow-step-timeline>`)
    expect(h.getAttribute('direction')).to.equal('horizontal')

    const v = await fixture<MellowStepTimeline>(html`<mellow-step-timeline direction="vertical"></mellow-step-timeline>`)
    expect(v.getAttribute('direction')).to.equal('vertical')
  })

  it('reflects position attribute', async () => {
    const first = await fixture<MellowStepTimeline>(html`<mellow-step-timeline direction="vertical" position="first"></mellow-step-timeline>`)
    expect(first.getAttribute('position')).to.equal('first')

    const middle = await fixture<MellowStepTimeline>(html`<mellow-step-timeline direction="vertical" position="middle"></mellow-step-timeline>`)
    expect(middle.getAttribute('position')).to.equal('middle')

    const last = await fixture<MellowStepTimeline>(html`<mellow-step-timeline direction="vertical" position="last"></mellow-step-timeline>`)
    expect(last.getAttribute('position')).to.equal('last')
  })

  it('renders vertical first position with only after connector', async () => {
    const el = await fixture<MellowStepTimeline>(html`
      <mellow-step-timeline direction="vertical" position="first" title="First"></mellow-step-timeline>
    `)
    const before = el.shadowRoot!.querySelector('.connector-before')
    const after = el.shadowRoot!.querySelector('.connector-after')
    expect(before).to.not.exist
    expect(after).to.exist
  })

  it('renders vertical last position with only before connector', async () => {
    const el = await fixture<MellowStepTimeline>(html`
      <mellow-step-timeline direction="vertical" position="last" title="Last"></mellow-step-timeline>
    `)
    const before = el.shadowRoot!.querySelector('.connector-before')
    const after = el.shadowRoot!.querySelector('.connector-after')
    expect(before).to.exist
    expect(after).to.not.exist
  })
})
