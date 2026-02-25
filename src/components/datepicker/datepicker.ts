import { LitElement, html, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { datepickerStyles } from './datepicker.styles.js'
import {
  type CalendarDay,
  type DatepickerPreset,
  parseISO,
  formatISO,
  isSameDay,
  isBetween,
  stripTime,
  addMonths,
  addYears,
  getCalendarGrid,
  getWeekdayNames,
  getMonthName,
  getYearsGrid,
  getDefaultPresets,
  parseRangeValue,
  orderDates,
} from './datepicker-utils.js'

export type DatepickerMode = 'single' | 'range'
type ViewType = 'days' | 'months' | 'years'

const chevronLeft = html`<svg viewBox="0 0 16 16" fill="none" width="16" height="16"><path d="M10 12L6 8l4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const chevronRight = html`<svg viewBox="0 0 16 16" fill="none" width="16" height="16"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`

@customElement('mellow-datepicker')
export class MellowDatepicker extends LitElement {
  static override styles = [datepickerStyles]

  @property({ reflect: true })
  mode: DatepickerMode = 'single'

  @property()
  value = ''

  @property({ attribute: 'min-date' })
  minDate = ''

  @property({ attribute: 'max-date' })
  maxDate = ''

  @property({ type: Boolean, reflect: true })
  presets = false

  @property({ attribute: false })
  presetItems: DatepickerPreset[] = []

  @property({ attribute: 'week-start', type: Number })
  weekStart: 0 | 1 = 1

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property()
  locale = 'en-US'

  @state() private _view: ViewType = 'days'
  @state() private _viewDate = new Date()
  @state() private _hoveredDate: Date | null = null
  @state() private _rangeStart: Date | null = null
  @state() private _pendingValue = ''

  override connectedCallback(): void {
    super.connectedCallback()
    this._syncFromValue()
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('value')) {
      this._syncFromValue()
    }
  }

  private _syncFromValue(): void {
    this._pendingValue = this.value
    if (this.mode === 'range') {
      const { start } = parseRangeValue(this.value)
      if (start) {
        this._viewDate = new Date(start.getFullYear(), start.getMonth(), 1)
      }
    } else {
      const d = parseISO(this.value)
      if (d) {
        this._viewDate = new Date(d.getFullYear(), d.getMonth(), 1)
      }
    }
  }

  private get _minDateParsed(): Date | null {
    return parseISO(this.minDate)
  }

  private get _maxDateParsed(): Date | null {
    return parseISO(this.maxDate)
  }

  private get _effectivePresets(): DatepickerPreset[] {
    if (this.presetItems.length > 0) return this.presetItems
    return getDefaultPresets(this.locale)
  }

  // ---- Navigation ----

  private _prevMonth(): void {
    this._viewDate = addMonths(this._viewDate, -1)
  }

  private _nextMonth(): void {
    this._viewDate = addMonths(this._viewDate, 1)
  }

  private _prevYear(): void {
    this._viewDate = addYears(this._viewDate, -1)
  }

  private _nextYear(): void {
    this._viewDate = addYears(this._viewDate, 1)
  }

  private _prevYearRange(): void {
    this._viewDate = addYears(this._viewDate, -15)
  }

  private _nextYearRange(): void {
    this._viewDate = addYears(this._viewDate, 15)
  }

  private _showMonths(): void {
    this._view = 'months'
  }

  private _showYears(): void {
    this._view = 'years'
  }

  // ---- Selection ----

  private _selectDay(day: CalendarDay): void {
    if (day.disabled) return

    if (this.mode === 'single') {
      this._pendingValue = formatISO(day.date)
      this._fireSelect(this._pendingValue)
    } else {
      if (this._rangeStart === null) {
        this._rangeStart = day.date
        this._pendingValue = formatISO(day.date)
        this._fireSelect(this._pendingValue)
      } else {
        const [start, end] = orderDates(this._rangeStart, day.date)
        this._pendingValue = `${formatISO(start)}/${formatISO(end)}`
        this._rangeStart = null
        this._hoveredDate = null
        this._fireSelect(this._pendingValue)
      }
    }
  }

  private _selectMonth(month: number): void {
    this._viewDate = new Date(this._viewDate.getFullYear(), month, 1)
    this._view = 'days'
  }

  private _selectYear(year: number): void {
    this._viewDate = new Date(year, this._viewDate.getMonth(), 1)
    this._view = 'months'
  }

  private _handleDayHover(day: CalendarDay): void {
    if (this.mode === 'range' && this._rangeStart !== null) {
      this._hoveredDate = day.date
    }
  }

  private _handleDayMouseLeave(): void {
    this._hoveredDate = null
  }

  private _goToToday(): void {
    const today = stripTime(new Date())
    this._viewDate = new Date(today.getFullYear(), today.getMonth(), 1)
    this._view = 'days'

    if (this.mode === 'single') {
      this._pendingValue = formatISO(today)
      this._fireSelect(this._pendingValue)
    }
  }

  private _selectPreset(preset: DatepickerPreset): void {
    const { start, end } = preset.getValue()
    if (this.mode === 'range') {
      this._pendingValue = `${start}/${end}`
    } else {
      this._pendingValue = start
    }
    this._rangeStart = null
    this._hoveredDate = null
    const d = parseISO(start)
    if (d) {
      this._viewDate = new Date(d.getFullYear(), d.getMonth(), 1)
    }
    this._fireSelect(this._pendingValue)
  }

  private _save(): void {
    if (!this._pendingValue) return
    this.value = this._pendingValue
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _fireSelect(value: string): void {
    this.dispatchEvent(new CustomEvent('mellow-select', {
      detail: { value },
      bubbles: true,
      composed: true,
    }))
  }

  // ---- Day classification ----

  private _isDaySelected(day: CalendarDay): boolean {
    if (this.mode === 'single') {
      const sel = parseISO(this._pendingValue)
      return sel !== null && isSameDay(day.date, sel)
    }
    const { start, end } = parseRangeValue(this._pendingValue)
    if (start && isSameDay(day.date, start)) return true
    if (end && isSameDay(day.date, end)) return true
    if (this._rangeStart && isSameDay(day.date, this._rangeStart)) return true
    return false
  }

  private _isDayInRange(day: CalendarDay): boolean {
    if (this.mode !== 'range') return false

    // Completed range
    const { start, end } = parseRangeValue(this._pendingValue)
    if (start && end) {
      return isBetween(day.date, start, end) && !isSameDay(day.date, start) && !isSameDay(day.date, end)
    }

    // Hover preview
    if (this._rangeStart && this._hoveredDate) {
      return isBetween(day.date, this._rangeStart, this._hoveredDate) &&
        !isSameDay(day.date, this._rangeStart) && !isSameDay(day.date, this._hoveredDate)
    }
    return false
  }

  private _isRangeStart(day: CalendarDay): boolean {
    if (this.mode !== 'range') return false
    const { start, end } = parseRangeValue(this._pendingValue)
    if (start && end) {
      return isSameDay(day.date, start)
    }
    if (this._rangeStart && this._hoveredDate) {
      const [s] = orderDates(this._rangeStart, this._hoveredDate)
      return isSameDay(day.date, s)
    }
    return false
  }

  private _isRangeEnd(day: CalendarDay): boolean {
    if (this.mode !== 'range') return false
    const { start, end } = parseRangeValue(this._pendingValue)
    if (start && end) {
      return isSameDay(day.date, end)
    }
    if (this._rangeStart && this._hoveredDate) {
      const [, e] = orderDates(this._rangeStart, this._hoveredDate)
      return isSameDay(day.date, e)
    }
    return false
  }

  private _isPresetActive(preset: DatepickerPreset): boolean {
    const { start, end } = preset.getValue()
    if (this.mode === 'range') {
      return this._pendingValue === `${start}/${end}`
    }
    return this._pendingValue === start
  }

  // ---- Keyboard ----

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (this._view !== 'days') return

    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
    if (!keys.includes(e.key)) return
    e.preventDefault()

    const current = parseISO(this._pendingValue) ?? stripTime(new Date())
    let next: Date

    switch (e.key) {
      case 'ArrowLeft':
        next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 1)
        break
      case 'ArrowRight':
        next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 1)
        break
      case 'ArrowUp':
        next = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 7)
        break
      case 'ArrowDown':
        next = new Date(current.getFullYear(), current.getMonth(), current.getDate() + 7)
        break
      default:
        return
    }

    if (this._minDateParsed && next < this._minDateParsed) return
    if (this._maxDateParsed && next > this._maxDateParsed) return

    if (next.getMonth() !== this._viewDate.getMonth() || next.getFullYear() !== this._viewDate.getFullYear()) {
      this._viewDate = new Date(next.getFullYear(), next.getMonth(), 1)
    }

    if (this.mode === 'single') {
      this._pendingValue = formatISO(next)
      this._fireSelect(this._pendingValue)
    }
  }

  // ---- Render ----

  override render() {
    return html`
      <div
        class="datepicker"
        role="group"
        aria-label="Date picker"
        @keydown=${this._handleKeydown}
      >
        ${this.presets ? this._renderPresets() : nothing}
        <div class="calendar">
          ${this._renderHeader()}
          ${this._view === 'days' ? this._renderDays() : nothing}
          ${this._view === 'months' ? this._renderMonths() : nothing}
          ${this._view === 'years' ? this._renderYears() : nothing}
          ${this._renderFooter()}
        </div>
      </div>
    `
  }

  private _renderPresets() {
    const items = this._effectivePresets
    return html`
      <div class="presets" role="list" aria-label="Date presets">
        ${items.map(preset => html`
          <button
            class=${classMap({ 'preset-btn': true, active: this._isPresetActive(preset) })}
            role="listitem"
            @click=${() => this._selectPreset(preset)}
          >${preset.label}</button>
        `)}
      </div>
    `
  }

  private _renderHeader() {
    if (this._view === 'days') {
      const monthName = getMonthName(this.locale, this._viewDate.getMonth())
      const year = this._viewDate.getFullYear()
      return html`
        <div class="header">
          <button class="header-btn" aria-label="Previous month" @click=${this._prevMonth}>${chevronLeft}</button>
          <div class="header-title">
            <button class="header-label" @click=${this._showMonths}>${monthName}</button>
            <button class="header-label" @click=${this._showYears}>${year}</button>
          </div>
          <button class="header-btn" aria-label="Next month" @click=${this._nextMonth}>${chevronRight}</button>
        </div>
      `
    }

    if (this._view === 'months') {
      const year = this._viewDate.getFullYear()
      return html`
        <div class="header">
          <button class="header-btn" aria-label="Previous year" @click=${this._prevYear}>${chevronLeft}</button>
          <div class="header-title">
            <button class="header-label" @click=${this._showYears}>${year}</button>
          </div>
          <button class="header-btn" aria-label="Next year" @click=${this._nextYear}>${chevronRight}</button>
        </div>
      `
    }

    // years view
    const years = getYearsGrid(this._viewDate.getFullYear())
    const first = years[0]
    const last = years[years.length - 1]
    return html`
      <div class="header">
        <button class="header-btn" aria-label="Previous years" @click=${this._prevYearRange}>${chevronLeft}</button>
        <div class="header-title">
          <span class="header-label" style="cursor:default">${first} – ${last}</span>
        </div>
        <button class="header-btn" aria-label="Next years" @click=${this._nextYearRange}>${chevronRight}</button>
      </div>
    `
  }

  private _renderDays() {
    const weekdays = getWeekdayNames(this.locale, this.weekStart)
    const grid = getCalendarGrid(this._viewDate, this.weekStart, this._minDateParsed, this._maxDateParsed)

    return html`
      <div class="weekdays">
        ${weekdays.map(wd => html`<span class="weekday">${wd}</span>`)}
      </div>
      <div
        class="days-grid"
        role="grid"
        aria-label="Calendar"
        @mouseleave=${this._handleDayMouseLeave}
      >
        ${grid.map(day => {
          const selected = this._isDaySelected(day)
          const inRange = this._isDayInRange(day)
          const rangeStart = this._isRangeStart(day)
          const rangeEnd = this._isRangeEnd(day)
          const classes = {
            'day-cell': true,
            'other-month': !day.currentMonth,
            'today': day.today,
            'selected': selected,
            'disabled': day.disabled,
            'in-range': inRange,
            'range-start': rangeStart,
            'range-end': rangeEnd,
          }
          return html`
            <button
              class=${classMap(classes)}
              tabindex=${day.currentMonth && !day.disabled ? '0' : '-1'}
              aria-label=${day.date.toLocaleDateString(this.locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              aria-selected=${selected ? 'true' : 'false'}
              ?disabled=${day.disabled}
              @click=${() => this._selectDay(day)}
              @mouseenter=${() => this._handleDayHover(day)}
            >
              <span class="day-number">${day.day}</span>
            </button>
          `
        })}
      </div>
    `
  }

  private _renderMonths() {
    const currentYear = this._viewDate.getFullYear()
    const months = Array.from({ length: 12 }, (_, i) => i)

    return html`
      <div class="months-grid" role="grid" aria-label="Months">
        ${months.map(month => {
          const name = getMonthName(this.locale, month)
          const selected = this._viewDate.getMonth() === month
          let disabled = false
          if (this._minDateParsed) {
            const endOfMonth = new Date(currentYear, month + 1, 0)
            if (endOfMonth < this._minDateParsed) disabled = true
          }
          if (this._maxDateParsed) {
            const startOfMonth = new Date(currentYear, month, 1)
            if (startOfMonth > this._maxDateParsed) disabled = true
          }
          return html`
            <button
              class=${classMap({ 'month-cell': true, selected, disabled })}
              ?disabled=${disabled}
              @click=${() => this._selectMonth(month)}
            >${name}</button>
          `
        })}
      </div>
    `
  }

  private _renderYears() {
    const years = getYearsGrid(this._viewDate.getFullYear())
    const currentYear = this._viewDate.getFullYear()

    return html`
      <div class="years-grid" role="grid" aria-label="Years">
        ${years.map(year => {
          let disabled = false
          if (this._minDateParsed && year < this._minDateParsed.getFullYear()) disabled = true
          if (this._maxDateParsed && year > this._maxDateParsed.getFullYear()) disabled = true
          return html`
            <button
              class=${classMap({ 'year-cell': true, selected: year === currentYear, disabled })}
              ?disabled=${disabled}
              @click=${() => this._selectYear(year)}
            >${year}</button>
          `
        })}
      </div>
    `
  }

  private _renderFooter() {
    const hasPending = this._pendingValue !== ''
    return html`
      <div class="footer">
        <button class="today-link" @click=${this._goToToday}>Today</button>
        <button class="save-btn" ?disabled=${!hasPending} @click=${this._save}>Save</button>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-datepicker': MellowDatepicker
  }
}
