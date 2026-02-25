import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { popoverStyles } from './popover.styles.js'

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right'
export type PopoverTrigger = 'click' | 'hover'

@customElement('mellow-popover')
export class MellowPopover extends LitElement {
  static override styles = [popoverStyles]

  @property({ type: Boolean, reflect: true })
  open = false

  @property({ reflect: true })
  placement: PopoverPlacement = 'bottom'

  @property({ reflect: true })
  trigger: PopoverTrigger = 'click'

  private readonly _onDocumentClick = (e: MouseEvent): void => {
    if (!this.contains(e.target as Node)) {
      this._close()
    }
  }

  override connectedCallback(): void {
    super.connectedCallback()
    if (this.open) {
      document.addEventListener('click', this._onDocumentClick)
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    document.removeEventListener('click', this._onDocumentClick)
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        document.addEventListener('click', this._onDocumentClick)
      } else {
        document.removeEventListener('click', this._onDocumentClick)
      }
    }
  }

  private _toggle(): void {
    if (this.open) {
      this._close()
    } else {
      this._open()
    }
  }

  private _open(): void {
    this.open = true
    this.dispatchEvent(new CustomEvent('mellow-toggle', {
      bubbles: true,
      composed: true,
      detail: { open: true },
    }))
  }

  private _close(): void {
    this.open = false
    this.dispatchEvent(new CustomEvent('mellow-toggle', {
      bubbles: true,
      composed: true,
      detail: { open: false },
    }))
  }

  private _handleTriggerClick(): void {
    if (this.trigger === 'click') {
      this._toggle()
    }
  }

  private _handleMouseEnter(): void {
    if (this.trigger === 'hover') {
      this._open()
    }
  }

  private _handleMouseLeave(): void {
    if (this.trigger === 'hover') {
      this._close()
    }
  }

  override render() {
    const contentClasses = {
      'popover-content': true,
      'open': this.open,
      [this.placement]: true,
    }

    return html`
      <div
        class="trigger"
        @click=${this._handleTriggerClick}
        @mouseenter=${this._handleMouseEnter}
        @mouseleave=${this._handleMouseLeave}
      >
        <slot name="trigger"></slot>
      </div>
      <div class=${classMap(contentClasses)} role="tooltip">
        <slot></slot>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-popover': MellowPopover
  }
}
