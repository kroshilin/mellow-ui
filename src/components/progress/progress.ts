import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { progressStyles } from './progress.styles.js'

export type ProgressSize = 'sm' | 'md' | 'lg'

@customElement('mellow-progress')
export class MellowProgress extends LitElement {
  static override styles = [progressStyles]

  @property({ type: Number })
  value = 0

  @property({ type: Number })
  max = 100

  @property({ reflect: true })
  size: ProgressSize = 'md'

  @property()
  label = ''

  private get percentage(): number {
    return Math.min(100, Math.max(0, (this.value / this.max) * 100))
  }

  override render() {
    const pct = this.percentage

    return html`
      <div
        class="wrapper"
        role="progressbar"
        aria-valuenow=${this.value}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-label=${this.label || 'Progress'}
      >
        ${this.label
          ? html`<div class="label">
              <span>${this.label}</span>
              <span>${Math.round(pct)}%</span>
            </div>`
          : nothing}
        <div class="track">
          <div class="bar" style="width: ${pct}%"></div>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-progress': MellowProgress
  }
}
