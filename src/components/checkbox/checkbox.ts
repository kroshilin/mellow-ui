import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { checkboxStyles } from './checkbox.styles.js'

const checkIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M3.5 8l3 3 6-6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const indeterminateIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 8h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>
`

export type CheckboxSize = 'lg' | 'md' | 'sm'

@customElement('mellow-checkbox')
export class MellowCheckbox extends LitElement {
  static override styles = [checkboxStyles]

  @property({ type: Boolean, reflect: true })
  checked = false

  @property({ type: Boolean, reflect: true })
  indeterminate = false

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ reflect: true })
  size: CheckboxSize = 'lg'

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'checkbox')
    this._updateAriaChecked()
    this._updateTabindex()
    this.addEventListener('click', this._handleClick)
    this.addEventListener('keydown', this._handleKeydown)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('click', this._handleClick)
    this.removeEventListener('keydown', this._handleKeydown)
  }

  override updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('checked') || changedProperties.has('indeterminate')) {
      this._updateAriaChecked()
    }
    if (changedProperties.has('disabled')) {
      this._updateTabindex()
    }
  }

  private _updateAriaChecked(): void {
    if (this.indeterminate) {
      this.setAttribute('aria-checked', 'mixed')
    } else {
      this.setAttribute('aria-checked', String(this.checked))
    }
  }

  private _updateTabindex(): void {
    this.setAttribute('tabindex', this.disabled ? '-1' : '0')
  }

  private _handleClick = (): void => {
    if (this.disabled) return
    this._toggle()
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (e.key !== ' ') return
    if (this.disabled) return
    e.preventDefault()
    this._toggle()
  }

  private _toggle(): void {
    this.checked = !this.checked
    this.indeterminate = false
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { checked: this.checked },
      bubbles: true,
      composed: true,
    }))
  }

  override render() {
    const boxClasses = {
      'box': true,
      'checked': this.checked && !this.indeterminate,
      'indeterminate': this.indeterminate,
    }

    return html`
      <div class=${classMap(boxClasses)}>
        ${this.checked && !this.indeterminate
          ? html`<span class="check-icon">${checkIcon}</span>`
          : nothing}
        ${this.indeterminate
          ? html`<span class="indeterminate-icon">${indeterminateIcon}</span>`
          : nothing}
      </div>
      <span class="label-text"><slot></slot></span>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-checkbox': MellowCheckbox
  }
}
