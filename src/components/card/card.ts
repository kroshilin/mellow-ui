import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { cardStyles } from './card.styles.js'

export type CardVariant = 'elevated' | 'outlined' | 'filled'
export type CardSize = 'compact' | 'large'

@customElement('mellow-card')
export class MellowCard extends LitElement {
  static override styles = [cardStyles]

  @property({ reflect: true })
  variant: CardVariant = 'elevated'

  @property({ reflect: true })
  size: CardSize = 'compact'

  @property()
  heading = ''

  @property()
  subtitle = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  override render() {
    const hasHeader = this.heading || this.subtitle
    return html`
      <div class="card" part="card" role="region">
        <div class="content">
          ${hasHeader
            ? html`
              <div class="header" part="header">
                <div class="header-icon">
                  <slot name="icon"></slot>
                </div>
                <div class="header-text">
                  ${this.heading
                    ? html`<p class="header-title">${this.heading}</p>`
                    : nothing}
                  ${this.subtitle
                    ? html`<p class="header-subtitle">${this.subtitle}</p>`
                    : nothing}
                </div>
                <div class="header-actions">
                  <slot name="actions"></slot>
                </div>
              </div>
            `
            : nothing}
          <div class="body" part="body">
            <slot></slot>
          </div>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-card': MellowCard
  }
}
