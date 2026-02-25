import { html, fixture, expect } from '@open-wc/testing'
import type { MellowFormField } from './form-field.js'
import './form-field.js'

describe('mellow-form-field', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field></mellow-form-field>`)
    expect(el).to.exist
    expect(el.label).to.equal('')
    expect(el.error).to.equal('')
    expect(el.hint).to.equal('')
    expect(el.required).to.equal(false)
  })

  it('renders label when label property is set', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field label="Email"></mellow-form-field>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.include('Email')
  })

  it('does not render label when label is empty', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field></mellow-form-field>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.not.exist
  })

  it('renders hint text when hint property is set', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field hint="Enter your email address"></mellow-form-field>`)
    const hint = el.shadowRoot!.querySelector('.hint')
    expect(hint).to.exist
    expect(hint!.textContent).to.include('Enter your email address')
  })

  it('renders error text when error property is set', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field error="This field is required"></mellow-form-field>`)
    const errorEl = el.shadowRoot!.querySelector('.error')
    expect(errorEl).to.exist
    expect(errorEl!.textContent).to.include('This field is required')
  })

  it('shows error instead of hint when both are set', async () => {
    const el = await fixture<MellowFormField>(html`
      <mellow-form-field hint="Some hint" error="Some error"></mellow-form-field>
    `)
    const errorEl = el.shadowRoot!.querySelector('.error')
    const hint = el.shadowRoot!.querySelector('.hint')
    expect(errorEl).to.exist
    expect(hint).to.not.exist
    expect(errorEl!.textContent).to.include('Some error')
  })

  it('shows required asterisk when required is true', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field label="Name" required></mellow-form-field>`)
    const asterisk = el.shadowRoot!.querySelector('.required-indicator')
    expect(asterisk).to.exist
    expect(asterisk!.textContent).to.include('*')
  })

  it('does not show required asterisk when required is false', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field label="Name"></mellow-form-field>`)
    const asterisk = el.shadowRoot!.querySelector('.required-indicator')
    expect(asterisk).to.not.exist
  })

  it('renders slotted content', async () => {
    const el = await fixture<MellowFormField>(html`
      <mellow-form-field label="Name">
        <input type="text" />
      </mellow-form-field>
    `)
    const slot = el.shadowRoot!.querySelector('.content slot')
    expect(slot).to.exist
  })

  it('generates a unique fieldId', async () => {
    const el1 = await fixture<MellowFormField>(html`<mellow-form-field label="First"></mellow-form-field>`)
    const el2 = await fixture<MellowFormField>(html`<mellow-form-field label="Second"></mellow-form-field>`)
    expect(el1.fieldId).to.be.a('string')
    expect(el2.fieldId).to.be.a('string')
    expect(el1.fieldId).to.not.equal(el2.fieldId)
  })

  it('sets for attribute on label matching fieldId', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field label="Email"></mellow-form-field>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.getAttribute('for')).to.equal(el.fieldId)
  })

  it('error has role="alert" for accessibility', async () => {
    const el = await fixture<MellowFormField>(html`<mellow-form-field error="Required"></mellow-form-field>`)
    const errorEl = el.shadowRoot!.querySelector('.error')
    expect(errorEl).to.exist
    expect(errorEl!.getAttribute('role')).to.equal('alert')
  })

  it('is accessible with label', async () => {
    const el = await fixture<MellowFormField>(html`
      <mellow-form-field label="Full name">
        <input type="text" aria-label="Full name" />
      </mellow-form-field>
    `)
    await expect(el).to.be.accessible()
  })
})
