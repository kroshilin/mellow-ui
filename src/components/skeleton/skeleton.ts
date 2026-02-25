import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { skeletonStyles } from './skeleton.styles.js'

export type SkeletonVariant = 'text' | 'circular' | 'rectangular'

@customElement('mellow-skeleton')
export class MellowSkeleton extends LitElement {
  static override styles = [skeletonStyles]

  @property({ reflect: true })
  variant: SkeletonVariant = 'text'

  @property()
  width = ''

  @property()
  height = ''

  @property({ type: Number })
  lines = 1

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('aria-busy', 'true')
  }

  private _buildInlineStyle(isLastLine: boolean): string {
    const parts: string[] = []

    if (this.width) {
      parts.push(`width: ${this.width}`)
    } else if (isLastLine && this.variant === 'text' && this.lines > 1) {
      parts.push('width: 70%')
    }

    if (this.height) {
      parts.push(`height: ${this.height}`)
    }

    return parts.join('; ')
  }

  override render() {
    const count = this.variant === 'text' ? Math.max(1, this.lines) : 1

    return html`${Array.from({ length: count }, (_, i) => {
      const isLastLine = i === count - 1 && count > 1
      const style = this._buildInlineStyle(isLastLine)
      return html`<div class="skeleton" style=${style || nothing}></div>`
    })}`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-skeleton': MellowSkeleton
  }
}
