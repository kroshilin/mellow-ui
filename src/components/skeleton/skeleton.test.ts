import { html, fixture, expect } from '@open-wc/testing'
import type { MellowSkeleton } from './skeleton.js'
import './skeleton.js'

describe('mellow-skeleton', () => {
  it('renders with default text variant', async () => {
    const el = await fixture<MellowSkeleton>(html`<mellow-skeleton></mellow-skeleton>`)
    expect(el).to.exist
    expect(el.variant).to.equal('text')
    expect(el.lines).to.equal(1)
    const skeleton = el.shadowRoot!.querySelector('.skeleton')!
    expect(skeleton).to.exist
  })

  it('reflects rectangular variant attribute', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton variant="rectangular"></mellow-skeleton>`
    )
    expect(el.variant).to.equal('rectangular')
    expect(el.getAttribute('variant')).to.equal('rectangular')
  })

  it('reflects circular variant attribute', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton variant="circular"></mellow-skeleton>`
    )
    expect(el.variant).to.equal('circular')
    expect(el.getAttribute('variant')).to.equal('circular')
  })

  it('applies custom width and height via inline style', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton variant="rectangular" width="200px" height="120px"></mellow-skeleton>`
    )
    const skeleton = el.shadowRoot!.querySelector('.skeleton') as HTMLElement
    expect(skeleton.style.width).to.equal('200px')
    expect(skeleton.style.height).to.equal('120px')
  })

  it('renders multiple skeleton lines when lines > 1', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton lines="3"></mellow-skeleton>`
    )
    const skeletons = el.shadowRoot!.querySelectorAll('.skeleton')
    expect(skeletons.length).to.equal(3)
  })

  it('makes the last line shorter at 70% width', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton lines="3"></mellow-skeleton>`
    )
    const skeletons = el.shadowRoot!.querySelectorAll('.skeleton')
    const lastLine = skeletons[skeletons.length - 1] as HTMLElement
    expect(lastLine.style.width).to.equal('70%')
  })

  it('does not shorten single line', async () => {
    const el = await fixture<MellowSkeleton>(
      html`<mellow-skeleton lines="1"></mellow-skeleton>`
    )
    const skeleton = el.shadowRoot!.querySelector('.skeleton') as HTMLElement
    expect(skeleton.style.width).to.equal('')
  })

  it('has aria-busy="true" on the host', async () => {
    const el = await fixture<MellowSkeleton>(html`<mellow-skeleton></mellow-skeleton>`)
    expect(el.getAttribute('aria-busy')).to.equal('true')
  })
})
