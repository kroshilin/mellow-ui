import { html, fixture, expect } from '@open-wc/testing'
import type { MellowDatepicker } from './datepicker.js'
import './datepicker.js'

function queryDay(el: MellowDatepicker, dayText: string): HTMLButtonElement | null {
  const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.day-cell:not(.other-month)')
  for (const btn of buttons) {
    if (btn.querySelector('.day-number')?.textContent?.trim() === dayText) {
      return btn
    }
  }
  return null
}

describe('mellow-datepicker', () => {
  it('renders with default properties', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    expect(el).to.exist
    expect(el.mode).to.equal('single')
    expect(el.value).to.equal('')
    expect(el.disabled).to.equal(false)
    expect(el.presets).to.equal(false)
    expect(el.weekStart).to.equal(1)
    expect(el.locale).to.equal('en-US')
  })

  it('renders the days grid with 42 cells', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    const cells = el.shadowRoot!.querySelectorAll('.day-cell')
    expect(cells.length).to.equal(42)
  })

  it('renders 7 weekday headers', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    const headers = el.shadowRoot!.querySelectorAll('.weekday')
    expect(headers.length).to.equal(7)
  })

  it('shows month and year in header', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const labels = el.shadowRoot!.querySelectorAll('.header-label')
    const text = Array.from(labels).map(l => l.textContent?.trim()).join(' ')
    expect(text).to.include('March')
    expect(text).to.include('2025')
  })

  it('selects a date in single mode', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-01"></mellow-datepicker>`)
    let selectValue = ''
    el.addEventListener('mellow-select', ((e: CustomEvent) => {
      selectValue = e.detail.value
    }) as EventListener)

    const day15 = queryDay(el, '15')
    expect(day15).to.exist
    day15!.click()
    await el.updateComplete

    expect(selectValue).to.equal('2025-03-15')
  })

  it('fires mellow-change on save', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-01"></mellow-datepicker>`)
    let changeValue = ''
    el.addEventListener('mellow-change', ((e: CustomEvent) => {
      changeValue = e.detail.value
    }) as EventListener)

    const day10 = queryDay(el, '10')
    day10!.click()
    await el.updateComplete

    const saveBtn = el.shadowRoot!.querySelector('.save-btn') as HTMLButtonElement
    saveBtn.click()
    await el.updateComplete

    expect(changeValue).to.equal('2025-03-10')
    expect(el.value).to.equal('2025-03-10')
  })

  it('highlights selected day', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const selected = el.shadowRoot!.querySelectorAll('.day-cell.selected')
    expect(selected.length).to.equal(1)
    const dayNum = selected[0].querySelector('.day-number')?.textContent?.trim()
    expect(dayNum).to.equal('15')
  })

  it('navigates to previous month', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const prevBtn = el.shadowRoot!.querySelector('.header-btn') as HTMLButtonElement
    prevBtn.click()
    await el.updateComplete

    const labels = el.shadowRoot!.querySelectorAll('.header-label')
    const month = labels[0].textContent?.trim()
    expect(month).to.equal('February')
  })

  it('navigates to next month', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const btns = el.shadowRoot!.querySelectorAll('.header-btn')
    const nextBtn = btns[btns.length - 1] as HTMLButtonElement
    nextBtn.click()
    await el.updateComplete

    const labels = el.shadowRoot!.querySelectorAll('.header-label')
    const month = labels[0].textContent?.trim()
    expect(month).to.equal('April')
  })

  it('switches to months view', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const monthLabel = el.shadowRoot!.querySelectorAll('.header-label')[0] as HTMLButtonElement
    monthLabel.click()
    await el.updateComplete

    const monthCells = el.shadowRoot!.querySelectorAll('.month-cell')
    expect(monthCells.length).to.equal(12)
  })

  it('switches to years view', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const yearLabel = el.shadowRoot!.querySelectorAll('.header-label')[1] as HTMLButtonElement
    yearLabel.click()
    await el.updateComplete

    const yearCells = el.shadowRoot!.querySelectorAll('.year-cell')
    expect(yearCells.length).to.equal(15)
  })

  it('selects month and returns to days view', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const monthLabel = el.shadowRoot!.querySelectorAll('.header-label')[0] as HTMLButtonElement
    monthLabel.click()
    await el.updateComplete

    const januaryBtn = el.shadowRoot!.querySelectorAll('.month-cell')[0] as HTMLButtonElement
    januaryBtn.click()
    await el.updateComplete

    const daysGrid = el.shadowRoot!.querySelector('.days-grid')
    expect(daysGrid).to.exist
    const labels = el.shadowRoot!.querySelectorAll('.header-label')
    expect(labels[0].textContent?.trim()).to.equal('January')
  })

  it('selects year and returns to months view', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const yearLabel = el.shadowRoot!.querySelectorAll('.header-label')[1] as HTMLButtonElement
    yearLabel.click()
    await el.updateComplete

    // Click a specific year
    const yearBtns = el.shadowRoot!.querySelectorAll('.year-cell')
    const btn2020 = Array.from(yearBtns).find(b => b.textContent?.trim() === '2020') as HTMLButtonElement
    if (btn2020) {
      btn2020.click()
      await el.updateComplete

      const monthCells = el.shadowRoot!.querySelectorAll('.month-cell')
      expect(monthCells.length).to.equal(12)
    }
  })

  it('goes to today on Today click', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2020-01-01"></mellow-datepicker>`)
    const todayBtn = el.shadowRoot!.querySelector('.today-link') as HTMLButtonElement
    todayBtn.click()
    await el.updateComplete

    const now = new Date()
    const labels = el.shadowRoot!.querySelectorAll('.header-label')
    const monthName = now.toLocaleDateString('en-US', { month: 'long' })
    expect(labels[0].textContent?.trim()).to.equal(monthName)
  })

  it('respects min-date constraint', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker value="2025-03-15" min-date="2025-03-10"></mellow-datepicker>`
    )
    const day5 = queryDay(el, '5')
    expect(day5).to.exist
    expect(day5!.classList.contains('disabled')).to.be.true
  })

  it('respects max-date constraint', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker value="2025-03-15" max-date="2025-03-20"></mellow-datepicker>`
    )
    const day25 = queryDay(el, '25')
    expect(day25).to.exist
    expect(day25!.classList.contains('disabled')).to.be.true
  })

  it('disables save when no value pending', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    const saveBtn = el.shadowRoot!.querySelector('.save-btn') as HTMLButtonElement
    expect(saveBtn.disabled).to.be.true
  })

  // Range mode tests

  it('renders in range mode', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker mode="range"></mellow-datepicker>`)
    expect(el.mode).to.equal('range')
  })

  it('selects a range with two clicks', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker mode="range" value="2025-03-01"></mellow-datepicker>`
    )
    let lastSelect = ''
    el.addEventListener('mellow-select', ((e: CustomEvent) => {
      lastSelect = e.detail.value
    }) as EventListener)

    const day10 = queryDay(el, '10')
    day10!.click()
    await el.updateComplete

    const day20 = queryDay(el, '20')
    day20!.click()
    await el.updateComplete

    expect(lastSelect).to.equal('2025-03-10/2025-03-20')
  })

  it('shows in-range styling for completed range', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker mode="range" value="2025-03-10/2025-03-20"></mellow-datepicker>`
    )
    const inRange = el.shadowRoot!.querySelectorAll('.day-cell.in-range')
    expect(inRange.length).to.be.greaterThan(0)
  })

  it('shows range-start and range-end classes', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker mode="range" value="2025-03-10/2025-03-20"></mellow-datepicker>`
    )
    const starts = el.shadowRoot!.querySelectorAll('.day-cell.range-start')
    const ends = el.shadowRoot!.querySelectorAll('.day-cell.range-end')
    expect(starts.length).to.equal(1)
    expect(ends.length).to.equal(1)
  })

  // Presets

  it('shows presets sidebar when presets=true', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker presets></mellow-datepicker>`)
    const presetsDiv = el.shadowRoot!.querySelector('.presets')
    expect(presetsDiv).to.exist
    const buttons = presetsDiv!.querySelectorAll('.preset-btn')
    expect(buttons.length).to.be.greaterThan(0)
  })

  it('does not show presets by default', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    const presetsDiv = el.shadowRoot!.querySelector('.presets')
    expect(presetsDiv).to.not.exist
  })

  it('selects a preset', async () => {
    const el = await fixture<MellowDatepicker>(
      html`<mellow-datepicker mode="range" presets></mellow-datepicker>`
    )
    let selectValue = ''
    el.addEventListener('mellow-select', ((e: CustomEvent) => {
      selectValue = e.detail.value
    }) as EventListener)

    const presetBtns = el.shadowRoot!.querySelectorAll('.preset-btn')
    // "Today" is the first default preset
    ;(presetBtns[0] as HTMLButtonElement).click()
    await el.updateComplete

    expect(selectValue).to.not.equal('')
  })

  // Disabled

  it('applies disabled attribute', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker disabled></mellow-datepicker>`)
    expect(el.disabled).to.be.true
  })

  // Accessibility

  it('has a group role', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker></mellow-datepicker>`)
    const group = el.shadowRoot!.querySelector('[role="group"]')
    expect(group).to.exist
  })

  it('day cells have aria-label', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const day = queryDay(el, '15')
    expect(day).to.exist
    expect(day!.getAttribute('aria-label')).to.include('March')
    expect(day!.getAttribute('aria-label')).to.include('15')
    expect(day!.getAttribute('aria-label')).to.include('2025')
  })

  it('day cells have aria-selected', async () => {
    const el = await fixture<MellowDatepicker>(html`<mellow-datepicker value="2025-03-15"></mellow-datepicker>`)
    const day = queryDay(el, '15')
    expect(day!.getAttribute('aria-selected')).to.equal('true')
    const day10 = queryDay(el, '10')
    expect(day10!.getAttribute('aria-selected')).to.equal('false')
  })
})
