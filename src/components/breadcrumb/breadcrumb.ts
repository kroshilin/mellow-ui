import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { breadcrumbStyles } from './breadcrumb.styles.js'
import type { MellowBreadcrumbItem } from './breadcrumb-item.js'

@customElement('mellow-breadcrumb')
export class MellowBreadcrumb extends LitElement {
  static override styles = [breadcrumbStyles]

  override firstUpdated(): void {
    this._syncSeparators()
  }

  private _syncSeparators(): void {
    const items = Array.from(
      this.querySelectorAll<MellowBreadcrumbItem>('mellow-breadcrumb-item'),
    )
    for (let i = 0; i < items.length; i++) {
      items[i].showSeparator = i > 0
    }
  }

  private _handleSlotChange(): void {
    this._syncSeparators()
  }

  override render() {
    return html`
      <nav aria-label="Breadcrumb">
        <ol class="breadcrumb-list">
          <slot @slotchange=${this._handleSlotChange}></slot>
        </ol>
      </nav>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-breadcrumb': MellowBreadcrumb
  }
}
