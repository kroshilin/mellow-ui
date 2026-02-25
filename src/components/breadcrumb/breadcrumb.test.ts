import { html, fixture, expect } from '@open-wc/testing'
import type { MellowBreadcrumb } from './breadcrumb.js'
import type { MellowBreadcrumbItem } from './breadcrumb-item.js'
import './breadcrumb.js'
import './breadcrumb-item.js'

describe('mellow-breadcrumb', () => {
  it('renders a nav element', async () => {
    const el = await fixture<MellowBreadcrumb>(
      html`<mellow-breadcrumb></mellow-breadcrumb>`,
    )
    const nav = el.shadowRoot!.querySelector('nav')
    expect(nav).to.exist
  })

  it('has aria-label "Breadcrumb" on the nav', async () => {
    const el = await fixture<MellowBreadcrumb>(
      html`<mellow-breadcrumb></mellow-breadcrumb>`,
    )
    const nav = el.shadowRoot!.querySelector('nav')!
    expect(nav.getAttribute('aria-label')).to.equal('Breadcrumb')
  })

  it('renders an ordered list for items', async () => {
    const el = await fixture<MellowBreadcrumb>(
      html`<mellow-breadcrumb></mellow-breadcrumb>`,
    )
    const ol = el.shadowRoot!.querySelector('ol.breadcrumb-list')
    expect(ol).to.exist
  })

  it('renders slotted breadcrumb items', async () => {
    const el = await fixture<MellowBreadcrumb>(html`
      <mellow-breadcrumb>
        <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
        <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
      </mellow-breadcrumb>
    `)
    const items = el.querySelectorAll('mellow-breadcrumb-item')
    expect(items.length).to.equal(2)
  })

  it('renders links with href attribute', async () => {
    const el = await fixture<MellowBreadcrumbItem>(
      html`<mellow-breadcrumb-item href="/home">Home</mellow-breadcrumb-item>`,
    )
    const anchor = el.shadowRoot!.querySelector('a')
    expect(anchor).to.exist
    expect(anchor!.getAttribute('href')).to.equal('/home')
  })

  it('renders a span when no href is provided', async () => {
    const el = await fixture<MellowBreadcrumbItem>(
      html`<mellow-breadcrumb-item>Current</mellow-breadcrumb-item>`,
    )
    const anchor = el.shadowRoot!.querySelector('a')
    const span = el.shadowRoot!.querySelector('.link')
    expect(anchor).to.not.exist
    expect(span).to.exist
  })

  it('sets aria-current="page" on the current item', async () => {
    const el = await fixture<MellowBreadcrumbItem>(
      html`<mellow-breadcrumb-item href="/current" current>Current</mellow-breadcrumb-item>`,
    )
    const anchor = el.shadowRoot!.querySelector('a')!
    expect(anchor.getAttribute('aria-current')).to.equal('page')
  })

  it('adds separators between items', async () => {
    const el = await fixture<MellowBreadcrumb>(html`
      <mellow-breadcrumb>
        <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
        <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
        <mellow-breadcrumb-item current>Widget</mellow-breadcrumb-item>
      </mellow-breadcrumb>
    `)

    const items = Array.from(
      el.querySelectorAll<MellowBreadcrumbItem>('mellow-breadcrumb-item'),
    )

    // Wait for items to update after separator sync
    await Promise.all(items.map(item => item.updateComplete))

    // First item should NOT have a separator
    const firstSep = items[0].shadowRoot!.querySelector('.separator')
    expect(firstSep).to.not.exist

    // Second and third items should have separators
    const secondSep = items[1].shadowRoot!.querySelector('.separator')
    expect(secondSep).to.exist
    expect(secondSep!.textContent).to.equal('/')

    const thirdSep = items[2].shadowRoot!.querySelector('.separator')
    expect(thirdSep).to.exist
  })

  it('is accessible', async () => {
    const el = await fixture(html`
      <mellow-breadcrumb>
        <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
        <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
        <mellow-breadcrumb-item current>Widget</mellow-breadcrumb-item>
      </mellow-breadcrumb>
    `)
    await expect(el).to.be.accessible()
  })
})
