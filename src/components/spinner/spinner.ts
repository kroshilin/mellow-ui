import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { spinnerStyles } from './spinner.styles.js'

export type SpinnerSize = 'sm' | 'md' | 'lg'

@customElement('mellow-spinner')
export class MellowSpinner extends LitElement {
  static override styles = [spinnerStyles]

  @property({ reflect: true })
  size: SpinnerSize = 'md'

  @property()
  label = 'Loading'

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'progressbar')
  }

  override updated(): void {
    this.setAttribute('aria-label', this.label)
  }

  override render() {
    return html`<div class="spinner"></div>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-spinner': MellowSpinner
  }
}
