import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { alertStyles } from './alert.styles.js'

export type AlertVariant = 'info' | 'accent' | 'danger' | 'warning' | 'success'

const infoIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <circle cx="10" cy="10" r="8.5" stroke="currentColor" stroke-width="1.2"/>
    <path d="M10 9v4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="10" cy="7" r="0.75" fill="currentColor"/>
  </svg>
`

const closeIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-alert')
export class MellowAlert extends LitElement {
  static override styles = [alertStyles]

  @property({ reflect: true })
  variant: AlertVariant = 'info'

  @property({ type: Boolean, reflect: true })
  dismissible = false

  @state()
  private _dismissed = false

  private _handleDismiss(): void {
    this._dismissed = true
    this.dispatchEvent(new CustomEvent('mellow-dismiss', {
      bubbles: true,
      composed: true,
    }))
  }

  override render() {
    if (this._dismissed) {
      return nothing
    }

    return html`
      <div class="alert" role="alert">
        <div class="icon-frame">
          <slot name="icon">${infoIcon}</slot>
        </div>
        <div class="content">
          <slot name="title">
            <slot></slot>
          </slot>
          <slot name="subtitle"></slot>
        </div>
        ${this.dismissible
          ? html`<button
              class="dismiss-btn"
              aria-label="Dismiss"
              @click=${this._handleDismiss}
            >${closeIcon}</button>`
          : nothing}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-alert': MellowAlert
  }
}
