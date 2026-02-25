import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { tagStyles } from './tag.styles.js'

export type TagSize = 'sm' | 'md'

const closeIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-tag')
export class MellowTag extends LitElement {
  static override styles = [tagStyles]

  @property({ reflect: true })
  size: TagSize = 'sm'

  @property({ type: Boolean, reflect: true })
  selected = false

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean, reflect: true })
  removable = false

  private _handleRemove(event: Event): void {
    event.stopPropagation()
    if (this.disabled) {
      return
    }
    this.dispatchEvent(new CustomEvent('mellow-remove', {
      bubbles: true,
      composed: true,
    }))
  }

  private _handleClick(): void {
    if (this.disabled) {
      return
    }
    this.dispatchEvent(new CustomEvent('mellow-select', {
      bubbles: true,
      composed: true,
      detail: { selected: !this.selected },
    }))
  }

  override render() {
    return html`
      <button
        class="tag"
        part="tag"
        ?disabled=${this.disabled}
        aria-pressed=${this.selected ? 'true' : 'false'}
        @click=${this._handleClick}
      >
        <span class="content">
          <slot name="icon-start"></slot>
          <slot></slot>
        </span>
        <slot name="counter"></slot>
        ${this.removable
          ? html`<span
              class="remove-btn"
              role="button"
              tabindex="0"
              aria-label="Remove"
              @click=${this._handleRemove}
              @keydown=${(e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  this._handleRemove(e)
                }
              }}
            >${closeIcon}</span>`
          : nothing}
      </button>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-tag': MellowTag
  }
}
