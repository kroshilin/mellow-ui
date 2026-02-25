import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { switchStyles } from './switch.styles.js'

export type SwitchSize = 'lg' | 'md'

@customElement('mellow-switch')
export class MellowSwitch extends LitElement {
  static override styles = [switchStyles]

  @property({ type: Boolean, reflect: true })
  checked = false

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ reflect: true })
  size: SwitchSize = 'lg'

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'switch')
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
    if (changedProperties.has('checked')) {
      this._updateAriaChecked()
    }
    if (changedProperties.has('disabled')) {
      this._updateTabindex()
    }
  }

  private _updateAriaChecked(): void {
    this.setAttribute('aria-checked', String(this.checked))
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
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { checked: this.checked },
      bubbles: true,
      composed: true,
    }))
  }

  override render() {
    const trackClasses = {
      'track': true,
      'checked': this.checked,
    }

    return html`
      <div class=${classMap(trackClasses)}>
        <div class="thumb"></div>
      </div>
      <span class="label-text"><slot></slot></span>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-switch': MellowSwitch
  }
}
