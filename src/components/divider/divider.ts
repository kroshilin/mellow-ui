import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { dividerStyles } from './divider.styles.js'

export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg'

@customElement('mellow-divider')
export class MellowDivider extends LitElement {
  static override styles = [dividerStyles]

  @property({ reflect: true })
  orientation: DividerOrientation = 'horizontal'

  @property({ reflect: true })
  spacing: DividerSpacing = 'none'

  override render() {
    return html`
      <div
        class="divider"
        role="separator"
        aria-orientation=${this.orientation}
      ></div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-divider': MellowDivider
  }
}
