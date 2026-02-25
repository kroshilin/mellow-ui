import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { dropdownStyles } from './dropdown.styles.js'
import type { MellowDropdownItem } from './dropdown-item.js'

export type DropdownPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
export type DropdownSize = 'xl' | 'xs'

const searchIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.5"/>
    <path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-dropdown')
export class MellowDropdown extends LitElement {
  static override styles = [dropdownStyles]

  @property({ type: Boolean, reflect: true })
  open = false

  @property({ reflect: true })
  placement: DropdownPlacement = 'bottom-start'

  @property({ reflect: true })
  size: DropdownSize = 'xl'

  @property({ type: Boolean })
  searchable = false

  @state()
  private _searchQuery = ''

  override connectedCallback(): void {
    super.connectedCallback()
    this.addEventListener('keydown', this._handleKeydown)
    this._handleOutsideClick = this._handleOutsideClick.bind(this)
    document.addEventListener('click', this._handleOutsideClick)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('keydown', this._handleKeydown)
    document.removeEventListener('click', this._handleOutsideClick)
  }

  private _getItems(): MellowDropdownItem[] {
    return Array.from(this.querySelectorAll('mellow-dropdown-item'))
  }

  private _getEnabledItems(): MellowDropdownItem[] {
    return this._getItems().filter(item => !item.disabled)
  }

  private _toggle(): void {
    this.open = !this.open
    if (!this.open) {
      this._searchQuery = ''
    }
  }

  private _close(): void {
    this.open = false
    this._searchQuery = ''
  }

  private _handleTriggerClick = (): void => {
    this._toggle()
  }

  private _handleOutsideClick(e: Event): void {
    if (!this.open) return
    const path = e.composedPath()
    if (!path.includes(this)) {
      this._close()
    }
  }

  private _handleItemClick = (e: Event): void => {
    if (!this.open) return
    const target = (e.target as Element).closest('mellow-dropdown-item') as MellowDropdownItem | null
    if (!target || target.disabled) return
    const value = target.textContent?.trim() ?? ''
    this._close()
    this.dispatchEvent(new CustomEvent('mellow-select', {
      detail: { value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleSearchInput = (e: Event): void => {
    const input = e.target as HTMLInputElement
    this._searchQuery = input.value
    this.dispatchEvent(new CustomEvent('mellow-search', {
      detail: { query: this._searchQuery },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.open) {
      e.preventDefault()
      this._close()
      return
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!this.open) {
        this.open = true
        return
      }
      const enabled = this._getEnabledItems()
      if (enabled.length === 0) return
      const focused = enabled.find(item =>
        item.shadowRoot?.querySelector('.item') === item.shadowRoot?.activeElement
      )
      let index = focused ? enabled.indexOf(focused) : -1
      if (e.key === 'ArrowDown') {
        index = (index + 1) % enabled.length
      } else {
        index = index <= 0 ? enabled.length - 1 : index - 1
      }
      const target = enabled[index]?.shadowRoot?.querySelector('.item') as HTMLElement | null
      target?.focus()
      return
    }

    if (e.key === 'Enter') {
      if (!this.open) return
      const active = this.querySelector('mellow-dropdown-item:focus-within') as MellowDropdownItem | null
      if (active && !active.disabled) {
        const value = active.textContent?.trim() ?? ''
        this._close()
        this.dispatchEvent(new CustomEvent('mellow-select', {
          detail: { value },
          bubbles: true,
          composed: true,
        }))
      }
    }
  }

  override render() {
    const menuClasses = {
      'menu': true,
      'open': this.open,
      [this.placement]: true,
    }

    return html`
      <div class="trigger" @click=${this._handleTriggerClick}>
        <slot name="trigger"></slot>
      </div>
      <div class=${classMap(menuClasses)} role="menu" @click=${this._handleItemClick}>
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
        <slot name="action"></slot>
        <div class="items">
          <slot></slot>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-dropdown': MellowDropdown
  }
}
