import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'

@customElement('mellow-dropdown-item')
export class MellowDropdownItem extends LitElement {
  static override styles = css`
    :host {
      display: block;
      flex-shrink: 0;
      width: 100%;
    }

    .item {
      display: flex;
      align-items: center;
      gap: var(--mellow-space-3, 12px);
      height: 48px;
      padding: 0 var(--mellow-space-3-5, 14px);
      background: var(--mellow-bg-surface-primary, white);
      cursor: pointer;
      transition: background-color 100ms ease;

      font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
      font-weight: var(--mellow-font-weight-regular, 400);
      font-size: var(--mellow-font-size-14, 14px);
      line-height: var(--mellow-line-height-18, 18px);
      color: var(--mellow-text-primary, #232222);
    }

    /* Size XS variant */

    :host([size='xs']) .item {
      height: auto;
      padding: 10px 12px;
      gap: 8px;
    }

    /* States */

    .item:hover,
    .item.highlighted {
      background: var(--mellow-bg-surface-secondary, #faf6f2);
    }

    .item.selected {
      background: var(--mellow-bg-surface-brand, #fcf2e8);
    }

    :host([disabled]) .item {
      opacity: 0.48;
      cursor: not-allowed;
      background: var(--mellow-bg-surface-primary, white);
    }

    :host([disabled]) .item:hover {
      background: var(--mellow-bg-surface-primary, white);
    }

    /* Text slot wrapper */

    .text {
      flex: 1 0 0;
      min-width: 0;
      min-height: 1px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
    }
  `

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean, reflect: true })
  selected = false

  @property({ type: Boolean })
  highlighted = false

  @property({ reflect: true })
  size: 'xl' | 'xs' = 'xl'

  override render() {
    const classes = {
      item: true,
      selected: this.selected,
      highlighted: this.highlighted,
    }

    return html`
      <div class=${classMap(classes)} role="menuitem" aria-disabled=${this.disabled ? 'true' : 'false'}>
        <slot name="prefix"></slot>
        <div class="text">
          <slot></slot>
        </div>
        <slot name="suffix"></slot>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-dropdown-item': MellowDropdownItem
  }
}
