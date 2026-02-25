import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { badgeStyles } from './badge.styles.js'

export type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'archive'

export type BadgeSize = 's' | 'm'

@customElement('mellow-badge')
export class MellowBadge extends LitElement {
  static override styles = [badgeStyles]

  @property({ reflect: true })
  variant: BadgeVariant = 'default'

  @property({ reflect: true })
  size: BadgeSize = 's'

  override render() {
    return html`
      <span class="content">
        <slot name="icon-start"></slot>
        <slot></slot>
        <slot name="icon-end"></slot>
      </span>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-badge': MellowBadge
  }
}
