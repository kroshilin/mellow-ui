import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { radioGroupStyles } from './radio.styles.js'
import type { MellowRadio } from './radio.js'

@customElement('mellow-radio-group')
export class MellowRadioGroup extends LitElement {
  static override styles = [radioGroupStyles]

  @property()
  name = ''

  @property()
  value = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'radiogroup')
    this.addEventListener('click', this._handleClick)
    this.addEventListener('keydown', this._handleKeydown)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('click', this._handleClick)
    this.removeEventListener('keydown', this._handleKeydown)
  }

  override firstUpdated(): void {
    this._syncRadios()
  }

  override updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('value')) {
      this._syncRadios()
    }
  }

  private _getRadios(): MellowRadio[] {
    return Array.from(this.querySelectorAll('mellow-radio'))
  }

  private _getEnabledRadios(): MellowRadio[] {
    return this._getRadios().filter(r => !r.disabled && !this.disabled)
  }

  private _syncRadios(): void {
    const radios = this._getRadios()
    for (const radio of radios) {
      radio.checked = radio.value === this.value
    }
  }

  private _selectRadio(radio: MellowRadio): void {
    this.value = radio.value
    this._syncRadios()
    radio.focus()
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleClick = (e: Event): void => {
    if (this.disabled) return
    const target = (e.target as Element).closest('mellow-radio') as MellowRadio | null
    if (!target || target.disabled) return
    this._selectRadio(target)
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (this.disabled) return
    const isNext = e.key === 'ArrowDown' || e.key === 'ArrowRight'
    const isPrev = e.key === 'ArrowUp' || e.key === 'ArrowLeft'
    if (!isNext && !isPrev) return

    e.preventDefault()
    const enabled = this._getEnabledRadios()
    if (enabled.length === 0) return

    const currentIndex = enabled.findIndex(r => r.value === this.value)
    let nextIndex: number

    if (currentIndex === -1) {
      nextIndex = 0
    } else if (isNext) {
      nextIndex = (currentIndex + 1) % enabled.length
    } else {
      nextIndex = (currentIndex - 1 + enabled.length) % enabled.length
    }

    this._selectRadio(enabled[nextIndex])
  }

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-radio-group': MellowRadioGroup
  }
}
