import { LitElement, html, svg } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { accordionItemStyles } from './accordion.styles.js'

const chevronIcon = svg`
  <svg class="chevron" viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

@customElement('mellow-accordion-item')
export class MellowAccordionItem extends LitElement {
  static override styles = [accordionItemStyles]

  @property({ type: Boolean, reflect: true })
  open = false

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property()
  header = ''

  private _toggle(): void {
    if (this.disabled) return

    const nextOpen = !this.open
    this.open = nextOpen

    this.dispatchEvent(new CustomEvent('mellow-toggle', {
      detail: { open: nextOpen },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      this._toggle()
    }
  }

  override render() {
    const contentId = 'content'
    const headerId = 'header'

    return html`
      <button
        id=${headerId}
        class="header"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls=${contentId}
        @click=${this._toggle}
        @keydown=${this._handleKeydown}
      >
        <span>${this.header}</span>
        ${chevronIcon}
      </button>
      <div class="content-wrapper" id=${contentId} role="region" aria-labelledby=${headerId}>
        <div class="content">
          <slot></slot>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-accordion-item': MellowAccordionItem
  }
}
