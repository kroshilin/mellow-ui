import { LitElement, html, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { dateRangeSelectStyles } from './date-range-select.styles.js'
import { parseRangeValue, formatISO, type DatepickerPreset } from '../datepicker/datepicker-utils.js'
import '../datepicker/datepicker.js'

export interface DateRangeChip {
  label: string
  getValue: () => { start: string; end: string }
}

const calendarIcon = html`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.5"/>
    <path d="M2 7h12" stroke="currentColor" stroke-width="1.5"/>
    <path d="M5 1v4M11 1v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-date-range-select')
export class MellowDateRangeSelect extends LitElement {
  static override styles = [dateRangeSelectStyles]

  @property()
  label = ''

  @property()
  placeholder = 'Select date range'

  @property()
  value = ''

  @property()
  helper = ''

  @property({ type: Boolean, reflect: true })
  error = false

  @property({ attribute: 'error-message' })
  errorMessage = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property()
  locale = 'en-US'

  @property({ attribute: 'min-date' })
  minDate = ''

  @property({ attribute: 'max-date' })
  maxDate = ''

  @property({ attribute: false })
  chips: DateRangeChip[] = []

  @state()
  private _open = false

  @state()
  private _activeChipIndex = -1

  private _boundHandleOutsideClick = this._handleOutsideClick.bind(this)

  override connectedCallback(): void {
    super.connectedCallback()
    document.addEventListener('click', this._boundHandleOutsideClick, true)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    document.removeEventListener('click', this._boundHandleOutsideClick, true)
  }

  private _handleOutsideClick(e: MouseEvent): void {
    if (!this._open) return
    const path = e.composedPath()
    if (!path.includes(this)) {
      this._open = false
    }
  }

  private _toggleOpen(): void {
    if (this.disabled) return
    this._open = !this._open
  }

  private _handleKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && this._open) {
      e.preventDefault()
      this._open = false
    }
    if ((e.key === 'Enter' || e.key === ' ') && !this._open) {
      e.preventDefault()
      this._toggleOpen()
    }
  }

  private _handleDatepickerChange(e: CustomEvent<{ value: string }>): void {
    const newValue = e.detail.value
    this.value = newValue
    this._activeChipIndex = this._findMatchingChipIndex(newValue)
    this._open = false
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleChipClick(index: number): void {
    const chip = this.chips[index]
    if (!chip) return

    const { start, end } = chip.getValue()
    const newValue = `${start}/${end}`
    this.value = newValue
    this._activeChipIndex = index
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _findMatchingChipIndex(value: string): number {
    return this.chips.findIndex(chip => {
      const { start, end } = chip.getValue()
      return value === `${start}/${end}`
    })
  }

  private _formatDisplayValue(): string {
    if (!this.value) return ''
    const { start, end } = parseRangeValue(this.value)
    if (!start) return ''

    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }
    const startStr = start.toLocaleDateString(this.locale, opts)

    if (!end) return startStr
    const endStr = end.toLocaleDateString(this.locale, opts)
    return `${startStr} – ${endStr}`
  }

  private get _presetItems(): DatepickerPreset[] {
    return this.chips.map(chip => ({
      label: chip.label,
      getValue: chip.getValue,
    }))
  }

  override render() {
    const displayValue = this._formatDisplayValue()
    const hasError = this.error || !!this.errorMessage
    const helperText = this.errorMessage || this.helper

    const selectClasses = {
      'select': true,
      'open': this._open,
      'error': hasError,
      'disabled': this.disabled,
    }

    const valueClasses = {
      'value': true,
      'placeholder': !displayValue,
    }

    return html`
      <div class="wrapper">
        ${this.label
          ? html`<label class="label">${this.label}</label>`
          : nothing}

        <div
          class=${classMap(selectClasses)}
          role="combobox"
          aria-expanded=${this._open ? 'true' : 'false'}
          aria-haspopup="dialog"
          tabindex=${this.disabled ? '-1' : '0'}
          @click=${this._toggleOpen}
          @keydown=${this._handleKeydown}
        >
          <span class=${classMap(valueClasses)}>
            ${displayValue || this.placeholder}
          </span>
          <span class="calendar-icon">${calendarIcon}</span>
        </div>

        ${this.chips.length > 0 ? html`
          <div class="chips" role="group" aria-label="Quick date ranges">
            ${this.chips.map((chip, i) => html`
              <button
                class=${classMap({ 'chip': true, 'active': i === this._activeChipIndex })}
                @click=${() => this._handleChipClick(i)}
              >${chip.label}</button>
            `)}
          </div>
        ` : nothing}

        ${helperText
          ? html`<div class=${classMap({ 'helper': true, 'error': hasError })} role=${hasError ? 'alert' : nothing}>${helperText}</div>`
          : nothing}

        ${this._open ? html`
          <div class="dropdown">
            <mellow-datepicker
              mode="range"
              .value=${this.value}
              locale=${this.locale}
              min-date=${this.minDate}
              max-date=${this.maxDate}
              ?presets=${this._presetItems.length > 0}
              .presetItems=${this._presetItems}
              @mellow-change=${this._handleDatepickerChange}
            ></mellow-datepicker>
          </div>
        ` : nothing}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-date-range-select': MellowDateRangeSelect
  }
}
