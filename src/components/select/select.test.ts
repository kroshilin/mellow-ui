import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowSelect } from './select.js'
import './select.js'
import './option.js'

describe('mellow-select', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    expect(el).to.exist
    expect(el.value).to.equal('')
    expect(el.disabled).to.be.false
  })

  it('renders placeholder when no value selected', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select placeholder="Choose...">
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const display = el.shadowRoot!.querySelector('.display-text')!
    expect(display.textContent).to.include('Choose...')
  })

  it('displays selected option label', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select value="b">
        <mellow-option value="a">Alpha</mellow-option>
        <mellow-option value="b">Beta</mellow-option>
      </mellow-select>
    `)
    const display = el.shadowRoot!.querySelector('.display-text')!
    expect(display.textContent).to.include('Beta')
  })

  it('renders label when set', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select label="Country">
        <mellow-option value="us">US</mellow-option>
      </mellow-select>
    `)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.include('Country')
  })

  it('renders error message', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select error="Required">
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Required')
  })

  it('opens dropdown on click', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')!
    ;(trigger as HTMLElement).click()
    await el.updateComplete
    const dropdown = el.shadowRoot!.querySelector('.dropdown')
    expect(dropdown).to.exist
  })

  it('selects option on click and fires mellow-change', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">Alpha</mellow-option>
        <mellow-option value="b">Beta</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const options = el.querySelectorAll('mellow-option')
    setTimeout(() => options[1].click())
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('b')
    expect(el.value).to.equal('b')
  })

  it('closes dropdown after selection', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const options = el.querySelectorAll('mellow-option')
    setTimeout(() => options[0].click())
    await oneEvent(el, 'mellow-change')
    await el.updateComplete
    const dropdown = el.shadowRoot!.querySelector('.dropdown')
    expect(dropdown).to.not.exist
  })

  it('does not open when disabled', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select disabled>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete
    const dropdown = el.shadowRoot!.querySelector('.dropdown')
    expect(dropdown).to.not.exist
  })

  it('closes on Escape', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.not.exist
  })

  it('navigates options with arrow keys and selects with Enter', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">Alpha</mellow-option>
        <mellow-option value="b">Beta</mellow-option>
        <mellow-option value="c">Charlie</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('b')
  })

  it('skips disabled options during keyboard navigation', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
        <mellow-option value="b" disabled>B</mellow-option>
        <mellow-option value="c">C</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    setTimeout(() => {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('c')
  })

  it('does not select disabled option on click', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
        <mellow-option value="b" disabled>B</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const options = el.querySelectorAll('mellow-option')
    options[1].click()
    await el.updateComplete
    expect(el.value).to.equal('')
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist
  })

  it('has proper ARIA attributes', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select label="Color">
        <mellow-option value="red">Red</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')!
    expect(trigger.getAttribute('role')).to.equal('combobox')
    expect(trigger.getAttribute('aria-expanded')).to.equal('false')
    expect(trigger.getAttribute('aria-haspopup')).to.equal('listbox')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select label="Country">
        <mellow-option value="us">United States</mellow-option>
        <mellow-option value="uk">United Kingdom</mellow-option>
      </mellow-select>
    `)
    await expect(el).to.be.accessible()
  })

  it('renders search input when searchable is true', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select searchable>
        <mellow-option value="a">Apple</mellow-option>
        <mellow-option value="b">Banana</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')
    expect(searchInput).to.exist
  })

  it('does not render search when searchable is false', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">Apple</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')
    expect(searchInput).to.not.exist
  })

  it('filters options by search query', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select searchable>
        <mellow-option value="a">Apple</mellow-option>
        <mellow-option value="b">Banana</mellow-option>
        <mellow-option value="c">Cherry</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')! as HTMLInputElement
    searchInput.value = 'an'
    searchInput.dispatchEvent(new Event('input', { bubbles: true }))
    await el.updateComplete

    const optionItems = el.shadowRoot!.querySelectorAll('.option-item')
    expect(optionItems.length).to.equal(1)
    expect(optionItems[0].textContent).to.include('Banana')
  })

  it('resets search query when dropdown closes', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select searchable>
        <mellow-option value="a">Apple</mellow-option>
        <mellow-option value="b">Banana</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')! as HTMLInputElement
    searchInput.value = 'App'
    searchInput.dispatchEvent(new Event('input', { bubbles: true }))
    await el.updateComplete

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await el.updateComplete

    trigger.click()
    await el.updateComplete
    const newSearchInput = el.shadowRoot!.querySelector('.search-input')! as HTMLInputElement
    expect(newSearchInput.value).to.equal('')
  })

  it('renders options with option-text wrapper', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">Alpha</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const optionText = el.shadowRoot!.querySelector('.option-text')
    expect(optionText).to.exist
  })

  it('applies selected class to matching option', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select value="b">
        <mellow-option value="a">Alpha</mellow-option>
        <mellow-option value="b">Beta</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const optionItems = el.shadowRoot!.querySelectorAll('.option-item')
    expect(optionItems[0].classList.contains('selected')).to.be.false
    expect(optionItems[1].classList.contains('selected')).to.be.true
  })

  it('renders dropdown with Figma-matching panel styles', async () => {
    const el = await fixture<MellowSelect>(html`
      <mellow-select>
        <mellow-option value="a">A</mellow-option>
      </mellow-select>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const dropdown = el.shadowRoot!.querySelector('.dropdown')!
    expect(dropdown.getAttribute('role')).to.equal('listbox')
    const optionsList = dropdown.querySelector('.options-list')
    expect(optionsList).to.exist
  })
})
