import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowRadio } from './radio.js'
import type { MellowRadioGroup } from './radio-group.js'
import './radio.js'
import './radio-group.js'

describe('mellow-radio', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">Option A</mellow-radio>`)
    expect(el).to.exist
    expect(el.value).to.equal('a')
    expect(el.checked).to.be.false
    expect(el.disabled).to.be.false
    expect(el.size).to.equal('lg')
  })

  it('renders the visual radio circle', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">A</mellow-radio>`)
    const circle = el.shadowRoot!.querySelector('.radio-circle')
    expect(circle).to.exist
  })

  it('shows inner dot when checked', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a" checked>A</mellow-radio>`)
    const dot = el.shadowRoot!.querySelector('.radio-dot')
    expect(dot).to.exist
  })

  it('does not show dot when unchecked', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">A</mellow-radio>`)
    const dot = el.shadowRoot!.querySelector('.radio-dot')
    expect(dot).to.not.exist
  })

  it('renders label from slot', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">Option A</mellow-radio>`)
    const slot = el.shadowRoot!.querySelector('slot')
    expect(slot).to.exist
  })

  it('has role="radio"', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">A</mellow-radio>`)
    expect(el.getAttribute('role')).to.equal('radio')
  })

  it('sets aria-checked', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a" checked>A</mellow-radio>`)
    expect(el.getAttribute('aria-checked')).to.equal('true')
  })

  it('defaults to lg size', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a">A</mellow-radio>`)
    expect(el.size).to.equal('lg')
    expect(el.getAttribute('size')).to.equal('lg')
  })

  it('supports md size', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a" size="md">A</mellow-radio>`)
    expect(el.size).to.equal('md')
    expect(el.getAttribute('size')).to.equal('md')
  })

  it('supports sm size', async () => {
    const el = await fixture<MellowRadio>(html`<mellow-radio value="a" size="sm">A</mellow-radio>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })
})

describe('mellow-radio-group', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
      </mellow-radio-group>
    `)
    expect(el).to.exist
    expect(el.name).to.equal('test')
    expect(el.value).to.equal('')
  })

  it('has role="radiogroup"', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test">
        <mellow-radio value="a">A</mellow-radio>
      </mellow-radio-group>
    `)
    expect(el.getAttribute('role')).to.equal('radiogroup')
  })

  it('selects radio matching initial value', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" value="b">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    expect(radios[0].checked).to.be.false
    expect(radios[1].checked).to.be.true
  })

  it('fires mellow-change on radio click', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    setTimeout(() => radios[1].click())
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('b')
    expect(el.value).to.equal('b')
  })

  it('deselects previous radio on new selection', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" value="a">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    setTimeout(() => radios[1].click())
    await oneEvent(el, 'mellow-change')
    expect(radios[0].checked).to.be.false
    expect(radios[1].checked).to.be.true
  })

  it('navigates with arrow keys', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" value="a">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
        <mellow-radio value="c">C</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('b')
    expect(radios[1].checked).to.be.true
  })

  it('wraps around with arrow keys', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" value="c">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
        <mellow-radio value="c">C</mellow-radio>
      </mellow-radio-group>
    `)
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('a')
  })

  it('does not select disabled radio', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b" disabled>B</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    radios[1].click()
    expect(el.value).to.equal('')
    expect(radios[1].checked).to.be.false
  })

  it('skips disabled radios during arrow navigation', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" value="a">
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b" disabled>B</mellow-radio>
        <mellow-radio value="c">C</mellow-radio>
      </mellow-radio-group>
    `)
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('c')
  })

  it('disables all radios when group is disabled', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="test" disabled>
        <mellow-radio value="a">A</mellow-radio>
        <mellow-radio value="b">B</mellow-radio>
      </mellow-radio-group>
    `)
    const radios = el.querySelectorAll('mellow-radio')
    radios[0].click()
    expect(el.value).to.equal('')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowRadioGroup>(html`
      <mellow-radio-group name="color" aria-label="Choose color">
        <mellow-radio value="red">Red</mellow-radio>
        <mellow-radio value="blue">Blue</mellow-radio>
      </mellow-radio-group>
    `)
    await expect(el).to.be.accessible()
  })
})
