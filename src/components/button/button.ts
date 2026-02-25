import { LitElement, html, svg } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { buttonStyles } from './button.styles.js'

export type ButtonVariant = 'primary' | 'secondary' | 'brand' | 'link'
export type ButtonSize = 'xs' | 'md' | 'xl'

const spinnerIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="2" opacity="0.25" />
    <path d="M10 2a8 8 0 0 1 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
`

@customElement('mellow-button')
export class MellowButton extends LitElement {
  static override styles = [buttonStyles]

  @property({ reflect: true })
  variant: ButtonVariant = 'primary'

  @property({ reflect: true })
  size: ButtonSize = 'md'

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean, reflect: true })
  loading = false

  override click(): void {
    if (!this.disabled && !this.loading) {
      super.click()
    }
  }

  override render() {
    return html`
      <button
        ?disabled=${this.disabled || this.loading}
        part="button"
        aria-busy=${this.loading ? 'true' : 'false'}
      >
        <span class="content" style=${this.loading ? 'visibility: hidden' : ''}>
          <slot name="icon-start"></slot>
          <slot></slot>
          <slot name="icon-end"></slot>
        </span>
        ${this.loading
          ? html`<span class="spinner-overlay"><span class="spinner">${spinnerIcon}</span></span>`
          : ''}
      </button>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-button': MellowButton
  }
}
