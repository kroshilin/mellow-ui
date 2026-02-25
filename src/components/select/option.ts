import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('mellow-option')
export class MellowOption extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
  `

  @property()
  value = ''

  @property()
  label = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  get displayLabel(): string {
    return this.label || this.textContent?.trim() || this.value
  }

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-option': MellowOption
  }
}
