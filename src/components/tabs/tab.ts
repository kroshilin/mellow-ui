import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

export type TabConfiguration = 'label-only' | 'label-icon' | 'icon-label' | 'icon-only' | 'label-counter'

@customElement('mellow-tab')
export class MellowTab extends LitElement {
  @property()
  label = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean, reflect: true })
  selected = false

  @property({ reflect: true })
  configuration: TabConfiguration = 'label-only'

  @property({ type: Number })
  counter?: number

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-tab': MellowTab
  }
}
