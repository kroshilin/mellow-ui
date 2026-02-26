import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowDateRangeSelect, DateRangeChip } from './date-range-select.js'
import './date-range-select.js'

const testChips: DateRangeChip[] = [
  {
    label: 'Last 7 days',
    getValue: () => ({ start: '2026-02-19', end: '2026-02-25' }),
  },
  {
    label: 'Last 30 days',
    getValue: () => ({ start: '2026-01-27', end: '2026-02-25' }),
  },
]

describe('mellow-date-range-select', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    expect(el).to.exist
    expect(el.value).to.equal('')
    expect(el.disabled).to.be.false
    expect(el.error).to.be.false
  })

  it('renders label when set', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select label="Date range"></mellow-date-range-select>
    `)
    const label = el.shadowRoot!.querySelector('.label')
    expect(label).to.exist
    expect(label!.textContent).to.include('Date range')
  })

  it('renders placeholder when no value', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select placeholder="Pick dates"></mellow-date-range-select>
    `)
    const valueEl = el.shadowRoot!.querySelector('.value')!
    expect(valueEl.textContent).to.include('Pick dates')
    expect(valueEl.classList.contains('placeholder')).to.be.true
  })

  it('displays formatted range value', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select value="2026-01-15/2026-02-15"></mellow-date-range-select>
    `)
    const valueEl = el.shadowRoot!.querySelector('.value')!
    expect(valueEl.classList.contains('placeholder')).to.be.false
    expect(valueEl.textContent!.trim()).to.include('2026')
  })

  it('renders helper text', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select helper="Choose period"></mellow-date-range-select>
    `)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Choose period')
  })

  it('renders error message', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select error error-message="Required field"></mellow-date-range-select>
    `)
    const helper = el.shadowRoot!.querySelector('.helper')
    expect(helper).to.exist
    expect(helper!.textContent).to.include('Required field')
    expect(helper!.classList.contains('error')).to.be.true
  })

  it('applies error classes to select trigger', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select error></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')!
    expect(selectEl.classList.contains('error')).to.be.true
  })

  it('applies disabled classes to select trigger', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select disabled></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')!
    expect(selectEl.classList.contains('disabled')).to.be.true
  })

  it('opens dropdown on click', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete
    const dropdown = el.shadowRoot!.querySelector('.dropdown')
    expect(dropdown).to.exist
  })

  it('does not open when disabled', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select disabled></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete
    const dropdown = el.shadowRoot!.querySelector('.dropdown')
    expect(dropdown).to.not.exist
  })

  it('closes dropdown on Escape', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist

    selectEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.not.exist
  })

  it('renders chips when provided', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    el.chips = testChips
    await el.updateComplete

    const chipEls = el.shadowRoot!.querySelectorAll('.chip')
    expect(chipEls.length).to.equal(2)
    expect(chipEls[0].textContent).to.include('Last 7 days')
    expect(chipEls[1].textContent).to.include('Last 30 days')
  })

  it('does not render chips section when empty', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const chipsGroup = el.shadowRoot!.querySelector('.chips')
    expect(chipsGroup).to.not.exist
  })

  it('selects chip and fires mellow-change', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    el.chips = testChips
    await el.updateComplete

    const chipEls = el.shadowRoot!.querySelectorAll('.chip')
    setTimeout(() => (chipEls[0] as HTMLElement).click())
    const event = await oneEvent(el, 'mellow-change')
    expect((event as CustomEvent).detail.value).to.equal('2026-02-19/2026-02-25')
    expect(el.value).to.equal('2026-02-19/2026-02-25')
  })

  it('highlights active chip', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    el.chips = testChips
    await el.updateComplete

    const chipEls = el.shadowRoot!.querySelectorAll('.chip')
    ;(chipEls[0] as HTMLElement).click()
    await el.updateComplete

    expect(chipEls[0].classList.contains('active')).to.be.true
    expect(chipEls[1].classList.contains('active')).to.be.false
  })

  it('renders calendar icon in trigger', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const icon = el.shadowRoot!.querySelector('.calendar-icon')
    expect(icon).to.exist
    expect(icon!.querySelector('svg')).to.exist
  })

  it('renders datepicker in range mode when open', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete

    const datepicker = el.shadowRoot!.querySelector('mellow-datepicker')
    expect(datepicker).to.exist
    expect(datepicker!.getAttribute('mode')).to.equal('range')
  })

  it('has proper ARIA attributes', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')!
    expect(selectEl.getAttribute('role')).to.equal('combobox')
    expect(selectEl.getAttribute('aria-expanded')).to.equal('false')
    expect(selectEl.getAttribute('aria-haspopup')).to.equal('dialog')
  })

  it('updates aria-expanded when open', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete
    expect(selectEl.getAttribute('aria-expanded')).to.equal('true')
  })

  it('toggles open state on click', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement

    selectEl.click()
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist

    selectEl.click()
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.not.exist
  })

  it('opens on Enter key when closed', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist
  })

  it('opens on Space key when closed', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    await el.updateComplete
    expect(el.shadowRoot!.querySelector('.dropdown')).to.exist
  })

  it('applies open class when dropdown visible', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete
    expect(selectEl.classList.contains('open')).to.be.true
  })

  it('passes presets to datepicker', async () => {
    const el = await fixture<MellowDateRangeSelect>(html`
      <mellow-date-range-select></mellow-date-range-select>
    `)
    el.chips = testChips
    await el.updateComplete

    const selectEl = el.shadowRoot!.querySelector('.select')! as HTMLElement
    selectEl.click()
    await el.updateComplete

    const datepicker = el.shadowRoot!.querySelector('mellow-datepicker')!
    expect(datepicker.presets).to.be.true
    expect(datepicker.presetItems.length).to.equal(2)
  })
})
