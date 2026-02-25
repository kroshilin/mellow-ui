import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { breadcrumbItemStyles } from './breadcrumb.styles.js'

@customElement('mellow-breadcrumb-item')
export class MellowBreadcrumbItem extends LitElement {
  static override styles = [breadcrumbItemStyles]

  @property()
  href = ''

  @property({ type: Boolean, reflect: true })
  current = false

  /** @internal Whether to show the separator before this item */
  @property({ type: Boolean, attribute: false })
  showSeparator = false

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('role', 'listitem')
  }

  override render() {
    const separator = this.showSeparator
      ? html`<span class="separator" aria-hidden="true">/</span>`
      : nothing

    const link = this.href
      ? html`<a href=${this.href} aria-current=${this.current ? 'page' : nothing}><slot></slot></a>`
      : html`<span class="link" aria-current=${this.current ? 'page' : nothing}><slot></slot></span>`

    return html`${separator}${link}`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-breadcrumb-item': MellowBreadcrumbItem
  }
}
