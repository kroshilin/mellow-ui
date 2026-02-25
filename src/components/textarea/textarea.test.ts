import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowTextarea } from './textarea.js'
import './textarea.js'

describe('mellow-textarea', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    expect(el).to.exist
    expect(el.value).to.equal('')
    expect(el.disabled).to.equal(false)
    expect(el.required).to.equal(false)
    expect(el.rows).to.equal(3)
    expect(el.resize).to.equal('vertical')
    expect(el.maxlength).to.equal(0)
  })

  it('renders a native textarea in shadow DOM', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea).to.exist
  })

  it('reflects value property to native textarea', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea value="hello"></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.value).to.equal('hello')
  })

  it('reflects placeholder attribute', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea placeholder="Enter text"></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.placeholder).to.equal('Enter text')
  })

  it('renders label when label attribute is set', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea label="Description"></mellow-textarea>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.include('Description')
  })

  it('does not render label when label is not set', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.not.exist
  })

  it('shows error message when error attribute is set', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea error="Required field"></mellow-textarea>`)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Required field')
  })

  it('shows helper text when helper attribute is set', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea helper="Max 500 chars"></mellow-textarea>`)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Max 500 chars')
  })

  it('sets aria-invalid when error is present', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea error="Bad input"></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.getAttribute('aria-invalid')).to.equal('true')
  })

  it('disables the native textarea when disabled', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea disabled></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.disabled).to.be.true
  })

  it('sets required on native textarea', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea required></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.required).to.be.true
  })

  it('sets rows on native textarea', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea rows="5"></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.rows).to.equal(5)
  })

  it('fires mellow-input event on input', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    setTimeout(() => {
      textarea.value = 'test'
      textarea.dispatchEvent(new Event('input', { bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-input')
    expect(event).to.exist
  })

  it('fires mellow-change event on change', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    setTimeout(() => {
      textarea.value = 'test'
      textarea.dispatchEvent(new Event('change', { bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect(event).to.exist
  })

  it('shows character count when maxlength is set', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea maxlength="256"></mellow-textarea>`)
    const charCount = el.shadowRoot!.querySelector('.char-count')
    expect(charCount).to.exist
    expect(charCount!.textContent).to.equal('0 / 256')
  })

  it('updates character count as value changes', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea maxlength="256" value="Hello"></mellow-textarea>`)
    const charCount = el.shadowRoot!.querySelector('.char-count')
    expect(charCount).to.exist
    expect(charCount!.textContent).to.equal('5 / 256')
  })

  it('does not show character count when maxlength is 0', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea></mellow-textarea>`)
    const charCount = el.shadowRoot!.querySelector('.char-count')
    expect(charCount).to.not.exist
  })

  it('sets maxlength attribute on native textarea', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea maxlength="100"></mellow-textarea>`)
    const textarea = el.shadowRoot!.querySelector('textarea')!
    expect(textarea.getAttribute('maxlength')).to.equal('100')
  })

  it('wraps textarea and helper in textarea-helper container', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea helper="Help text"></mellow-textarea>`)
    const textareaHelper = el.shadowRoot!.querySelector('.textarea-helper')
    expect(textareaHelper).to.exist
    const container = textareaHelper!.querySelector('.textarea-container')
    expect(container).to.exist
  })

  it('shows helper text and char count together', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea helper="Help text" maxlength="256"></mellow-textarea>`)
    const helperRow = el.shadowRoot!.querySelector('.helper-row')
    expect(helperRow).to.exist
    const helper = helperRow!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Help text')
    const charCount = helperRow!.querySelector('.char-count')
    expect(charCount).to.exist
    expect(charCount!.textContent).to.equal('0 / 256')
  })

  it('reflects error attribute to host', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea error="Error text"></mellow-textarea>`)
    expect(el.hasAttribute('error')).to.be.true
  })

  it('is accessible', async () => {
    const el = await fixture<MellowTextarea>(html`<mellow-textarea label="Comments"></mellow-textarea>`)
    await expect(el).to.be.accessible({ ignoredRules: ['color-contrast'] })
  })
})
