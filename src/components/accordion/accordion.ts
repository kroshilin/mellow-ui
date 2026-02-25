import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { accordionStyles } from './accordion.styles.js'
import type { MellowAccordionItem } from './accordion-item.js'

@customElement('mellow-accordion')
export class MellowAccordion extends LitElement {
  static override styles = [accordionStyles]

  @property({ type: Boolean })
  multiple = false

  override connectedCallback(): void {
    super.connectedCallback()
    this.addEventListener('mellow-toggle', this._handleToggle as EventListener)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this.removeEventListener('mellow-toggle', this._handleToggle as EventListener)
  }

  private _handleToggle = (e: CustomEvent<{ open: boolean }>): void => {
    if (this.multiple) return

    const target = e.target as MellowAccordionItem
    if (!e.detail.open) return

    const items = Array.from(
      this.querySelectorAll<MellowAccordionItem>('mellow-accordion-item')
    )

    items.forEach((item) => {
      if (item !== target && item.open) {
        item.open = false
      }
    })
  }

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-accordion': MellowAccordion
  }
}
