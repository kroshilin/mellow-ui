import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { unsafeHTML } from 'lit/directives/unsafe-html.js'
import { iconStyles } from './icon.styles.js'
import { getIcon } from './icon-registry.js'

export type IconSize = 'sm' | 'md' | 'lg' | 'xl'

@customElement('mellow-icon')
export class MellowIcon extends LitElement {
  static override styles = [iconStyles]

  @property({ reflect: true })
  name = ''

  @property({ reflect: true })
  size: IconSize = 'md'

  @property()
  label = ''

  override updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('label')) {
      this._updateAccessibility()
    }
  }

  override connectedCallback(): void {
    super.connectedCallback()
    this._updateAccessibility()
  }

  private _updateAccessibility(): void {
    if (this.label) {
      this.setAttribute('role', 'img')
      this.setAttribute('aria-label', this.label)
      this.removeAttribute('aria-hidden')
    } else {
      this.removeAttribute('role')
      this.removeAttribute('aria-label')
      this.setAttribute('aria-hidden', 'true')
    }
  }

  override render() {
    const svg = getIcon(this.name)

    if (!svg) {
      return nothing
    }

    return html`${unsafeHTML(svg)}`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-icon': MellowIcon
  }
}
