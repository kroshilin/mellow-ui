import { LitElement, html, svg } from 'lit'
import { customElement, property, query } from 'lit/decorators.js'
import { dialogStyles } from './dialog.styles.js'

export type DialogSize = 'sm' | 'md' | 'lg' | 'full'

const closeIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-dialog')
export class MellowDialog extends LitElement {
  static override styles = [dialogStyles]

  @property({ type: Boolean, reflect: true })
  open = false

  @property({ reflect: true })
  size: DialogSize = 'md'

  @property({ type: Boolean, reflect: true })
  dismissible = true

  @query('dialog')
  private _dialog!: HTMLDialogElement

  override updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('open')) {
      if (this.open) {
        if (!this._dialog.open) {
          this._dialog.showModal()
        }
      } else {
        if (this._dialog.open) {
          this._dialog.close()
        }
      }
    }
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      e.preventDefault()
      if (this.dismissible) {
        this._close()
      }
    }
  }

  private _handleDialogClose = (): void => {
    if (this.open) {
      this._close()
    }
  }

  private _handleDismissClick = (): void => {
    this._close()
  }

  private _close(): void {
    this.open = false
    this.dispatchEvent(new CustomEvent('mellow-close', {
      bubbles: true,
      composed: true,
    }))
  }

  override render() {
    return html`
      <dialog
        aria-modal="true"
        role="dialog"
        @keydown=${this._handleKeydown}
        @close=${this._handleDialogClose}
      >
        <div class="header">
          <slot name="header"></slot>
          ${this.dismissible
            ? html`<button class="close-btn" aria-label="Close" @click=${this._handleDismissClick}>${closeIcon}</button>`
            : ''}
        </div>
        <div class="body">
          <slot></slot>
        </div>
        <div class="footer">
          <slot name="footer"></slot>
        </div>
      </dialog>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-dialog': MellowDialog
  }
}
