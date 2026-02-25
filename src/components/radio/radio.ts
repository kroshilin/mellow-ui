import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { radioStyles } from './radio.styles.js'

export type RadioSize = 'lg' | 'md' | 'sm'

@customElement('mellow-radio')
export class MellowRadio extends LitElement {
  static override styles = [radioStyles]

  @property()
  value = ''

  @property({ type: Boolean, reflect: true })
  checked = false

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ reflect: true })
  size: RadioSize = 'lg'

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'radio')
    this._updateAriaChecked()
  }

  override updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('checked')) {
      this._updateAriaChecked()
    }
  }

  private _updateAriaChecked(): void {
    this.setAttribute('aria-checked', String(this.checked))
  }

  override render() {
    const circleClasses = {
      'radio-circle': true,
      'checked': this.checked,
    }

    return html`
      <div class=${classMap(circleClasses)}>
        ${this.checked ? html`<div class="radio-dot"></div>` : nothing}
      </div>
      <span class="label-text"><slot></slot></span>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-radio': MellowRadio
  }
}
