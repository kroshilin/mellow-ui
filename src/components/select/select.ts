import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { selectStyles } from './select.styles.js'
import type { MellowOption } from './option.js'

const chevronIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const searchIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.5"/>
    <path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-select')
export class MellowSelect extends LitElement {
  static override styles = [selectStyles]

  @property()
  value = ''

  @property()
  placeholder = ''

  @property()
  label = ''

  @property()
  error = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean })
  searchable = false

  @state()
  private _open = false

  @state()
  private _highlightedIndex = -1

  @state()
  private _searchQuery = ''

  override connectedCallback(): void {
    super.connectedCallback()
    this.addEventListener('keydown', this._handleKeydown)
    this.addEventListener('click', this._handleOptionClick)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('keydown', this._handleKeydown)
    this.removeEventListener('click', this._handleOptionClick)
  }

  private _getOptions(): MellowOption[] {
    return Array.from(this.querySelectorAll('mellow-option'))
  }

  private _getEnabledOptions(): MellowOption[] {
    return this._getOptions().filter(o => !o.disabled)
  }

  private _getFilteredOptions(): MellowOption[] {
    const allOptions = this._getOptions()
    if (!this._searchQuery) return allOptions
    const query = this._searchQuery.toLowerCase()
    return allOptions.filter(o => o.displayLabel.toLowerCase().includes(query))
  }

  private _getSelectedLabel(): string {
    if (!this.value) return ''
    const option = this._getOptions().find(o => o.value === this.value)
    return option?.displayLabel ?? ''
  }

  private _toggleOpen(): void {
    if (this.disabled) return
    this._open = !this._open
    if (this._open) {
      this._highlightedIndex = -1
      this._searchQuery = ''
    }
  }

  private _close(): void {
    this._open = false
    this._highlightedIndex = -1
    this._searchQuery = ''
  }

  private _selectValue(value: string): void {
    this.value = value
    this._close()
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleOptionClick = (e: Event): void => {
    if (!this._open) return
    const target = (e.target as Element).closest('mellow-option') as MellowOption | null
    if (!target || target.disabled) return
    this._selectValue(target.value)
  }

  private _handleSearchInput = (e: Event): void => {
    const input = e.target as HTMLInputElement
    this._searchQuery = input.value
    this._highlightedIndex = -1
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (this.disabled) return

    if (e.key === 'Escape' && this._open) {
      e.preventDefault()
      this._close()
      return
    }

    if (e.key === 'Enter' || e.key === ' ') {
      if (e.key === ' ' && this.searchable && this._open) return
      e.preventDefault()
      if (!this._open) {
        this._toggleOpen()
        return
      }
      if (this._highlightedIndex >= 0) {
        const filtered = this._getFilteredOptions()
        const enabled = filtered.filter(o => !o.disabled)
        if (enabled[this._highlightedIndex]) {
          this._selectValue(enabled[this._highlightedIndex].value)
        }
      }
      return
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!this._open) {
        this._toggleOpen()
        return
      }
      const filtered = this._getFilteredOptions()
      const enabled = filtered.filter(o => !o.disabled)
      if (enabled.length === 0) return

      if (e.key === 'ArrowDown') {
        this._highlightedIndex = (this._highlightedIndex + 1) % enabled.length
      } else {
        this._highlightedIndex = this._highlightedIndex <= 0
          ? enabled.length - 1
          : this._highlightedIndex - 1
      }
    }
  }

  override render() {
    const selectedLabel = this._getSelectedLabel()
    const filteredOptions = this._getFilteredOptions()
    const enabledFiltered = filteredOptions.filter(o => !o.disabled)

    const triggerClasses = {
      'trigger': true,
      'open': this._open,
    }

    const chevronClasses = {
      'chevron': true,
      'open': this._open,
    }

    const displayClasses = {
      'display-text': true,
      'placeholder': !selectedLabel,
    }

    return html`
      <div class="wrapper">
        ${this.label
          ? html`<label class="label" id="select-label">${this.label}</label>`
          : nothing}
        <div
          class=${classMap(triggerClasses)}
          role="combobox"
          aria-expanded=${this._open ? 'true' : 'false'}
          aria-haspopup="listbox"
          aria-labelledby=${this.label ? 'select-label' : nothing}
          tabindex=${this.disabled ? '-1' : '0'}
          @click=${this._toggleOpen}
        >
          <span class=${classMap(displayClasses)}>
            ${selectedLabel || this.placeholder || '\u00A0'}
          </span>
          <span class=${classMap(chevronClasses)}>${chevronIcon}</span>
        </div>
        ${this._open ? html`
          <div class="dropdown" role="listbox">
            ${this.searchable ? html`
              <div class="search-row">
                <span class="search-icon">${searchIcon}</span>
                <input
                  class="search-input"
                  type="text"
                  placeholder="Search"
                  .value=${this._searchQuery}
                  @input=${this._handleSearchInput}
                  @click=${(e: Event) => e.stopPropagation()}
                />
                <div class="search-divider"></div>
              </div>
            ` : nothing}
            <div class="options-list">
              ${filteredOptions.map(option => {
                const enabledIndex = enabledFiltered.indexOf(option)
                const optionClasses = {
                  'option-item': true,
                  'selected': option.value === this.value,
                  'highlighted': enabledIndex === this._highlightedIndex,
                  'disabled': option.disabled,
                }
                return html`
                  <div
                    class=${classMap(optionClasses)}
                    role="option"
                    aria-selected=${option.value === this.value ? 'true' : 'false'}
                    aria-disabled=${option.disabled ? 'true' : 'false'}
                    @click=${() => {
                      if (!option.disabled) this._selectValue(option.value)
                    }}
                  >
                    <span class="option-text">${option.displayLabel}</span>
                  </div>
                `
              })}
            </div>
          </div>
        ` : nothing}
        ${this.error
          ? html`<div class="helper" id="helper-text" role="alert">${this.error}</div>`
          : nothing}
      </div>
      <div class="hidden-slot"><slot></slot></div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-select': MellowSelect
  }
}
