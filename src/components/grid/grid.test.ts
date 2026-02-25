import { html, fixture, expect } from '@open-wc/testing'
import type { MellowGrid } from './grid.js'
import './grid.js'

describe('mellow-grid', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid></mellow-grid>`)
    expect(el).to.exist
    expect(el.columns).to.equal(1)
    expect(el.gap).to.equal('md')
    expect(el.align).to.equal('stretch')
  })

  it('sets grid-template-columns for numeric columns', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid .columns=${3}></mellow-grid>`)
    await el.updateComplete
    expect(el.style.gridTemplateColumns).to.equal('repeat(3, 1fr)')
  })

  it('uses string columns directly as grid-template-columns', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid .columns=${'1fr 2fr'}></mellow-grid>`)
    await el.updateComplete
    expect(el.style.gridTemplateColumns).to.equal('1fr 2fr')
  })

  it('reflects gap attribute to host', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid gap="sm"></mellow-grid>`)
    expect(el.getAttribute('gap')).to.equal('sm')
    expect(el.gap).to.equal('sm')
  })

  it('supports none gap', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid gap="none"></mellow-grid>`)
    expect(el.getAttribute('gap')).to.equal('none')
    expect(el.gap).to.equal('none')
  })

  it('supports xs gap', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid gap="xs"></mellow-grid>`)
    expect(el.getAttribute('gap')).to.equal('xs')
    expect(el.gap).to.equal('xs')
  })

  it('supports lg gap', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid gap="lg"></mellow-grid>`)
    expect(el.getAttribute('gap')).to.equal('lg')
    expect(el.gap).to.equal('lg')
  })

  it('supports xl gap', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid gap="xl"></mellow-grid>`)
    expect(el.getAttribute('gap')).to.equal('xl')
    expect(el.gap).to.equal('xl')
  })

  it('reflects align attribute to host', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid align="center"></mellow-grid>`)
    expect(el.getAttribute('align')).to.equal('center')
    expect(el.align).to.equal('center')
  })

  it('supports align start', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid align="start"></mellow-grid>`)
    expect(el.align).to.equal('start')
  })

  it('supports align end', async () => {
    const el = await fixture<MellowGrid>(html`<mellow-grid align="end"></mellow-grid>`)
    expect(el.align).to.equal('end')
  })

  it('renders slotted children', async () => {
    const el = await fixture<MellowGrid>(html`
      <mellow-grid>
        <div class="child-a">A</div>
        <div class="child-b">B</div>
      </mellow-grid>
    `)
    const slot = el.shadowRoot!.querySelector('slot') as HTMLSlotElement
    expect(slot).to.exist
    const assigned = slot.assignedElements()
    expect(assigned.length).to.equal(2)
  })
})
