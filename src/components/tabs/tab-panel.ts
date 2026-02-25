import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('mellow-tab-panel')
export class MellowTabPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    :host(:not([active])) {
      display: none;
    }
  `

  @property({ type: Boolean, reflect: true })
  active = false

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-tab-panel': MellowTabPanel
  }
}
