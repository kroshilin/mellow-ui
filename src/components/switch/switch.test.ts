import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowSwitch } from './switch.js'
import './switch.js'

describe('mellow-switch', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el).to.exist
    expect(el.checked).to.be.false
    expect(el.disabled).to.be.false
    expect(el.size).to.equal('lg')
  })

  it('renders the track and thumb', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    const track = el.shadowRoot!.querySelector('.track')
    const thumb = el.shadowRoot!.querySelector('.thumb')
    expect(track).to.exist
    expect(thumb).to.exist
  })

  it('has role="switch"', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el.getAttribute('role')).to.equal('switch')
  })

  it('sets aria-checked', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el.getAttribute('aria-checked')).to.equal('false')

    el.checked = true
    await el.updateComplete
    expect(el.getAttribute('aria-checked')).to.equal('true')
  })

  it('has tabindex="0" when not disabled', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el.getAttribute('tabindex')).to.equal('0')
  })

  it('has tabindex="-1" when disabled', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch disabled></mellow-switch>`)
    expect(el.getAttribute('tabindex')).to.equal('-1')
  })

  it('toggles on click', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el.checked).to.be.false
    setTimeout(() => el.click())
    const event = await oneEvent(el, 'mellow-change')
    expect(el.checked).to.be.true
    expect((event as CustomEvent).detail.checked).to.be.true
  })

  it('toggles off on second click', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch checked></mellow-switch>`)
    expect(el.checked).to.be.true
    setTimeout(() => el.click())
    const event = await oneEvent(el, 'mellow-change')
    expect(el.checked).to.be.false
    expect((event as CustomEvent).detail.checked).to.be.false
  })

  it('does not toggle when disabled', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch disabled></mellow-switch>`)
    el.click()
    expect(el.checked).to.be.false
  })

  it('toggles on space key', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect(el.checked).to.be.true
    expect((event as CustomEvent).detail.checked).to.be.true
  })

  it('does not toggle on other keys', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(el.checked).to.be.false
  })

  it('renders label from slot', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch>Dark mode</mellow-switch>`)
    const slot = el.shadowRoot!.querySelector('slot')
    expect(slot).to.exist
  })

  it('adds checked class to track when checked', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch checked></mellow-switch>`)
    const track = el.shadowRoot!.querySelector('.track')!
    expect(track.classList.contains('checked')).to.be.true
  })

  it('defaults to lg size', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch></mellow-switch>`)
    expect(el.size).to.equal('lg')
    expect(el.getAttribute('size')).to.equal('lg')
  })

  it('supports md size', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch size="md"></mellow-switch>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowSwitch>(html`<mellow-switch>Enable notifications</mellow-switch>`)
    await expect(el).to.be.accessible()
  })
})
