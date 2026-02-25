import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowCheckbox } from './checkbox.js'
import './checkbox.js'

describe('mellow-checkbox', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el).to.exist
    expect(el.checked).to.equal(false)
    expect(el.indeterminate).to.equal(false)
    expect(el.disabled).to.equal(false)
    expect(el.size).to.equal('lg')
  })

  it('renders the visual checkbox box', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    const box = el.shadowRoot!.querySelector('.box')
    expect(box).to.exist
  })

  it('renders label from slot', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox>Accept terms</mellow-checkbox>`)
    const slot = el.shadowRoot!.querySelector('slot')
    expect(slot).to.exist
  })

  it('reflects checked property', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox checked></mellow-checkbox>`)
    expect(el.checked).to.be.true
    expect(el.getAttribute('aria-checked')).to.equal('true')
  })

  it('toggles checked on click', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el.checked).to.be.false
    setTimeout(() => el.click())
    const event = await oneEvent(el, 'mellow-change')
    expect(el.checked).to.be.true
    expect((event as CustomEvent).detail.checked).to.be.true
  })

  it('does not toggle when disabled', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox disabled></mellow-checkbox>`)
    el.click()
    expect(el.checked).to.be.false
  })

  it('toggles on space key', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect(el.checked).to.be.true
    expect((event as CustomEvent).detail.checked).to.be.true
  })

  it('does not toggle on other keys', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(el.checked).to.be.false
  })

  it('supports indeterminate state', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox indeterminate></mellow-checkbox>`)
    expect(el.indeterminate).to.be.true
    expect(el.getAttribute('aria-checked')).to.equal('mixed')
  })

  it('clears indeterminate on toggle', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox indeterminate></mellow-checkbox>`)
    setTimeout(() => el.click())
    await oneEvent(el, 'mellow-change')
    expect(el.indeterminate).to.be.false
    expect(el.checked).to.be.true
  })

  it('sets aria-checked attribute', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el.getAttribute('aria-checked')).to.equal('false')

    el.checked = true
    await el.updateComplete
    expect(el.getAttribute('aria-checked')).to.equal('true')
  })

  it('sets aria-checked to mixed for indeterminate', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox indeterminate></mellow-checkbox>`)
    expect(el.getAttribute('aria-checked')).to.equal('mixed')
  })

  it('has role="checkbox"', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el.getAttribute('role')).to.equal('checkbox')
  })

  it('has tabindex="0" when not disabled', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el.getAttribute('tabindex')).to.equal('0')
  })

  it('has tabindex="-1" when disabled', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox disabled></mellow-checkbox>`)
    expect(el.getAttribute('tabindex')).to.equal('-1')
  })

  it('shows check icon when checked', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox checked></mellow-checkbox>`)
    const icon = el.shadowRoot!.querySelector('.check-icon')
    expect(icon).to.exist
  })

  it('shows dash icon when indeterminate', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox indeterminate></mellow-checkbox>`)
    const icon = el.shadowRoot!.querySelector('.indeterminate-icon')
    expect(icon).to.exist
  })

  it('defaults to lg size', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox></mellow-checkbox>`)
    expect(el.size).to.equal('lg')
    expect(el.getAttribute('size')).to.equal('lg')
  })

  it('supports md size', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox size="md"></mellow-checkbox>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('supports sm size', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox size="sm"></mellow-checkbox>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowCheckbox>(html`<mellow-checkbox>Accept terms</mellow-checkbox>`)
    await expect(el).to.be.accessible()
  })
})
