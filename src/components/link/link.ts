import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { linkStyles } from './link.styles.js'

export type LinkVariant = 'default' | 'subtle'

const externalIcon = svg`
  <svg class="external-icon" viewBox="0 0 12 12" fill="none" width="12" height="12" aria-hidden="true">
    <path d="M3.5 1.5h7v7M10.5 1.5L1.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

@customElement('mellow-link')
export class MellowLink extends LitElement {
  static override styles = [linkStyles]

  @property()
  href = ''

  @property()
  target = ''

  @property({ reflect: true })
  variant: LinkVariant = 'default'

  @property({ type: Boolean, reflect: true })
  disabled = false

  override render() {
    const isExternal = this.target === '_blank'
    const rel = isExternal ? 'noopener noreferrer' : undefined

    return html`
      <a
        href=${this.href}
        target=${this.target || nothing}
        rel=${rel ?? nothing}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        tabindex=${this.disabled ? '-1' : '0'}
        part="anchor"
      >
        <slot></slot>${isExternal ? externalIcon : ''}
      </a>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-link': MellowLink
  }
}
