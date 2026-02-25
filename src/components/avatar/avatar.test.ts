import { html, fixture, expect } from '@open-wc/testing'
import type { MellowAvatar } from './avatar.js'
import './avatar.js'

describe('mellow-avatar', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowAvatar>(html`<mellow-avatar></mellow-avatar>`)
    expect(el).to.exist
    expect(el.size).to.equal('md')
    expect(el.src).to.equal('')
    expect(el.name).to.equal('')
    expect(el.alt).to.equal('')
  })

  it('shows initials from name', async () => {
    const el = await fixture<MellowAvatar>(html`<mellow-avatar name="John"></mellow-avatar>`)
    const initials = el.shadowRoot!.querySelector('.initials')!
    expect(initials).to.exist
    expect(initials.textContent).to.equal('J')
  })

  it('shows first letters of first two words as initials', async () => {
    const el = await fixture<MellowAvatar>(html`<mellow-avatar name="John Doe"></mellow-avatar>`)
    const initials = el.shadowRoot!.querySelector('.initials')!
    expect(initials.textContent).to.equal('JD')
  })

  it('supports all sizes', async () => {
    const sm = await fixture<MellowAvatar>(html`<mellow-avatar size="sm" name="A"></mellow-avatar>`)
    expect(sm.size).to.equal('sm')
    expect(sm.getAttribute('size')).to.equal('sm')

    const md = await fixture<MellowAvatar>(html`<mellow-avatar size="md" name="A"></mellow-avatar>`)
    expect(md.size).to.equal('md')
    expect(md.getAttribute('size')).to.equal('md')

    const lg = await fixture<MellowAvatar>(html`<mellow-avatar size="lg" name="A"></mellow-avatar>`)
    expect(lg.size).to.equal('lg')
    expect(lg.getAttribute('size')).to.equal('lg')
  })

  it('shows img when src is set', async () => {
    const el = await fixture<MellowAvatar>(
      html`<mellow-avatar src="https://example.com/photo.jpg" alt="User photo"></mellow-avatar>`
    )
    const img = el.shadowRoot!.querySelector('img')!
    expect(img).to.exist
    expect(img.getAttribute('src')).to.equal('https://example.com/photo.jpg')
    expect(img.getAttribute('alt')).to.equal('User photo')
  })

  it('falls back to initials on image error', async () => {
    const el = await fixture<MellowAvatar>(
      html`<mellow-avatar src="https://example.com/broken.jpg" name="Jane Smith"></mellow-avatar>`
    )
    const img = el.shadowRoot!.querySelector('img')!
    expect(img).to.exist

    img.dispatchEvent(new Event('error'))
    await el.updateComplete

    const initials = el.shadowRoot!.querySelector('.initials')!
    expect(initials).to.exist
    expect(initials.textContent).to.equal('JS')
    expect(el.shadowRoot!.querySelector('img')).to.not.exist
  })

  it('shows fallback icon when no name or src', async () => {
    const el = await fixture<MellowAvatar>(html`<mellow-avatar></mellow-avatar>`)
    const fallback = el.shadowRoot!.querySelector('.fallback-icon')!
    expect(fallback).to.exist
    const svgEl = fallback.querySelector('svg')
    expect(svgEl).to.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowAvatar>(html`<mellow-avatar name="John Doe"></mellow-avatar>`)
    await expect(el).to.be.accessible()
  })
})
