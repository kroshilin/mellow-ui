import { html, fixture, expect } from '@open-wc/testing'
import type { MellowSpinner } from './spinner.js'
import './spinner.js'

describe('mellow-spinner', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner></mellow-spinner>`)
    expect(el).to.exist
    expect(el.size).to.equal('md')
    expect(el.label).to.equal('Loading')
  })

  it('renders size sm', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner size="sm"></mellow-spinner>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })

  it('renders size md', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner size="md"></mellow-spinner>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('renders size lg', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner size="lg"></mellow-spinner>`)
    expect(el.size).to.equal('lg')
    expect(el.getAttribute('size')).to.equal('lg')
  })

  it('has role progressbar', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner></mellow-spinner>`)
    expect(el.getAttribute('role')).to.equal('progressbar')
  })

  it('has default aria-label of Loading', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner></mellow-spinner>`)
    expect(el.getAttribute('aria-label')).to.equal('Loading')
  })

  it('supports custom label for aria-label', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner label="Saving data"></mellow-spinner>`)
    expect(el.getAttribute('aria-label')).to.equal('Saving data')
  })

  it('renders a div.spinner in shadow DOM', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner></mellow-spinner>`)
    const spinner = el.shadowRoot!.querySelector('div.spinner')
    expect(spinner).to.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowSpinner>(html`<mellow-spinner></mellow-spinner>`)
    await expect(el).to.be.accessible()
  })
})
