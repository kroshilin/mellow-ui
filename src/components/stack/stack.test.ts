import { html, fixture, expect } from '@open-wc/testing'
import type { MellowStack } from './stack.js'
import './stack.js'

describe('mellow-stack', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack></mellow-stack>`)
    expect(el).to.exist
    expect(el.direction).to.equal('column')
    expect(el.gap).to.equal('md')
    expect(el.align).to.equal('stretch')
    expect(el.justify).to.equal('start')
    expect(el.wrap).to.equal(false)
  })

  it('supports row direction', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack direction="row"></mellow-stack>`)
    expect(el.direction).to.equal('row')
    expect(el.getAttribute('direction')).to.equal('row')
  })

  it('supports none gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="none"></mellow-stack>`)
    expect(el.gap).to.equal('none')
    expect(el.getAttribute('gap')).to.equal('none')
  })

  it('supports xs gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="xs"></mellow-stack>`)
    expect(el.gap).to.equal('xs')
    expect(el.getAttribute('gap')).to.equal('xs')
  })

  it('supports sm gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="sm"></mellow-stack>`)
    expect(el.gap).to.equal('sm')
    expect(el.getAttribute('gap')).to.equal('sm')
  })

  it('supports md gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="md"></mellow-stack>`)
    expect(el.gap).to.equal('md')
  })

  it('supports lg gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="lg"></mellow-stack>`)
    expect(el.gap).to.equal('lg')
    expect(el.getAttribute('gap')).to.equal('lg')
  })

  it('supports xl gap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack gap="xl"></mellow-stack>`)
    expect(el.gap).to.equal('xl')
    expect(el.getAttribute('gap')).to.equal('xl')
  })

  it('supports align center', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack align="center"></mellow-stack>`)
    expect(el.align).to.equal('center')
    expect(el.getAttribute('align')).to.equal('center')
  })

  it('supports align start', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack align="start"></mellow-stack>`)
    expect(el.align).to.equal('start')
  })

  it('supports align end', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack align="end"></mellow-stack>`)
    expect(el.align).to.equal('end')
  })

  it('supports justify between', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack justify="between"></mellow-stack>`)
    expect(el.justify).to.equal('between')
    expect(el.getAttribute('justify')).to.equal('between')
  })

  it('supports justify around', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack justify="around"></mellow-stack>`)
    expect(el.justify).to.equal('around')
  })

  it('supports wrap', async () => {
    const el = await fixture<MellowStack>(html`<mellow-stack wrap></mellow-stack>`)
    expect(el.wrap).to.equal(true)
    expect(el.hasAttribute('wrap')).to.be.true
  })

  it('renders children via slot', async () => {
    const el = await fixture<MellowStack>(html`
      <mellow-stack>
        <div>Child 1</div>
        <div>Child 2</div>
      </mellow-stack>
    `)
    const slot = el.shadowRoot!.querySelector('slot') as HTMLSlotElement
    expect(slot).to.exist
    const assigned = slot.assignedElements()
    expect(assigned.length).to.equal(2)
  })
})
