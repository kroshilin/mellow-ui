import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowInput } from './input.js'
import './input.js'

describe('mellow-input', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    expect(el).to.exist
    expect(el.type).to.equal('text')
    expect(el.size).to.equal('sm')
    expect(el.value).to.equal('')
    expect(el.disabled).to.equal(false)
    expect(el.required).to.equal(false)
  })

  it('renders a native input in shadow DOM', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input).to.exist
  })

  it('reflects value property to native input', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input value="hello"></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.value).to.equal('hello')
  })

  it('reflects placeholder attribute', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input placeholder="Enter text"></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.placeholder).to.equal('Enter text')
  })

  it('renders label when label attribute is set', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input label="Email"></mellow-input>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.include('Email')
  })

  it('does not render label when label is not set', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.not.exist
  })

  it('shows error message when error attribute is set', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input error="Required field"></mellow-input>`)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Required field')
  })

  it('shows helper text when helper attribute is set', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input helper="Enter your email"></mellow-input>`)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Enter your email')
  })

  it('sets aria-invalid when error is present', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input error="Bad input"></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.getAttribute('aria-invalid')).to.equal('true')
  })

  it('disables the native input when disabled', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input disabled></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.disabled).to.be.true
  })

  it('sets required on native input', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input required></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.required).to.be.true
  })

  it('fires mellow-input event on input', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    setTimeout(() => {
      input.value = 'test'
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-input')
    expect(event).to.exist
  })

  it('fires mellow-change event on change', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    setTimeout(() => {
      input.value = 'test'
      input.dispatchEvent(new Event('change', { bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect(event).to.exist
  })

  it('supports different input types', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input type="email"></mellow-input>`)
    const input = el.shadowRoot!.querySelector('input')!
    expect(input.type).to.equal('email')
  })

  it('renders clear button when clearable and has value', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input value="hello" clearable></mellow-input>`)
    const clearBtn = el.shadowRoot!.querySelector('.clear-btn')
    expect(clearBtn).to.exist
  })

  it('does not render clear button when no value', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input clearable></mellow-input>`)
    const clearBtn = el.shadowRoot!.querySelector('.clear-btn')
    expect(clearBtn).to.not.exist
  })

  it('defaults to sm size', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input></mellow-input>`)
    expect(el.size).to.equal('sm')
    expect(el.getAttribute('size')).to.equal('sm')
  })

  it('accepts md size', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input size="md"></mellow-input>`)
    expect(el.size).to.equal('md')
  })

  it('accepts xl size', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input size="xl"></mellow-input>`)
    expect(el.size).to.equal('xl')
  })

  it('reflects error attribute to host', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input error="Error text"></mellow-input>`)
    expect(el.hasAttribute('error')).to.be.true
  })

  it('wraps input and helper in input-helper container', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input helper="Help text"></mellow-input>`)
    const inputHelper = el.shadowRoot!.querySelector('.input-helper')
    expect(inputHelper).to.exist
    const container = inputHelper!.querySelector('.input-container')
    expect(container).to.exist
    const helper = inputHelper!.querySelector('.helper')
    expect(helper).to.exist
  })

  it('is accessible', async () => {
    const el = await fixture<MellowInput>(html`<mellow-input label="Name"></mellow-input>`)
    await expect(el).to.be.accessible({ ignoredRules: ['color-contrast'] })
  })
})
