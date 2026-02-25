import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { toastStyles } from './toast.styles.js'

export type ToastVariant = 'info' | 'accent' | 'danger' | 'warning' | 'success'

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

@customElement('mellow-toast')
export class MellowToast extends LitElement {
  static override styles = [toastStyles]

  @property({ reflect: true })
  variant: ToastVariant = 'info'

  @property()
  message = ''

  @property({ type: Number })
  duration = 5000

  @state()
  private _visible = false

  @state()
  private _entering = false

  @state()
  private _exiting = false

  private _autoTimer: ReturnType<typeof setTimeout> | undefined

  static show(options: {
    message: string
    variant?: ToastVariant
    duration?: number
    container?: HTMLElement
  }): MellowToast {
    const toast = document.createElement('mellow-toast') as MellowToast
    toast.message = options.message
    if (options.variant) {
      toast.variant = options.variant
    }
    if (options.duration !== undefined) {
      toast.duration = options.duration
    }
    const container = options.container ?? document.body
    container.appendChild(toast)
    return toast
  }

  override connectedCallback(): void {
    super.connectedCallback()
    this._visible = true
    this._entering = false
    requestAnimationFrame(() => {
      this._entering = true
    })
    this._scheduleAutoDismiss()
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this._clearAutoTimer()
  }

  private _scheduleAutoDismiss(): void {
    this._clearAutoTimer()
    if (this.duration > 0) {
      this._autoTimer = setTimeout(() => {
        this._dismiss()
      }, this.duration)
    }
  }

  private _clearAutoTimer(): void {
    if (this._autoTimer !== undefined) {
      clearTimeout(this._autoTimer)
      this._autoTimer = undefined
    }
  }

  private _dismiss(): void {
    this._exiting = true
    setTimeout(() => {
      this._visible = false
      this.dispatchEvent(new CustomEvent('mellow-dismiss', {
        bubbles: true,
        composed: true,
      }))
      this.remove()
    }, 200)
  }

  private _handleClose(): void {
    this._clearAutoTimer()
    this._dismiss()
  }

  override render() {
    if (!this._visible) {
      return nothing
    }

    const toastClasses = {
      'toast': true,
      'entering': this._entering && !this._exiting,
      'exiting': this._exiting,
    }

    return html`
      <div class=${classMap(toastClasses)} role="status" aria-live="polite">
        <div class="icon-frame">
          <slot name="icon">${infoIcon}</slot>
        </div>
        <span class="message">${this.message}</span>
        <button
          class="close-btn"
          aria-label="Close"
          @click=${this._handleClose}
        >${closeIcon}</button>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-toast': MellowToast
  }
}
