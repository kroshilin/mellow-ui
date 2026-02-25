import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { map } from 'lit/directives/map.js'
import { stepperStyles } from './stepper.styles.js'

@customElement('mellow-stepper')
export class MellowStepper extends LitElement {
  static override styles = [stepperStyles]

  /** Current step (0-based). Segments up to and including this index are filled. */
  @property({ type: Number, reflect: true })
  current = 0

  /** Total number of steps / segments. Must be at least 2. */
  @property({ type: Number, reflect: true, attribute: 'total-steps' })
  totalSteps = 7

  /** Accessible label for the stepper. */
  @property()
  label = ''

  private get clampedTotal(): number {
    return Math.max(2, this.totalSteps)
  }

  private get clampedCurrent(): number {
    return Math.min(Math.max(0, this.current), this.clampedTotal - 1)
  }

  override render() {
    const total = this.clampedTotal
    const current = this.clampedCurrent
    const segments = Array.from({ length: total }, (_, i) => i)

    return html`
      <div
        role="progressbar"
        aria-valuenow=${current}
        aria-valuemin="0"
        aria-valuemax=${total - 1}
        aria-label=${this.label || 'Progress'}
        style="display: contents"
      >
        ${map(
          segments,
          (i) => html`
            <div
              class="segment"
              ?data-filled=${i <= current}
            ></div>
          `
        )}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-stepper': MellowStepper
  }
}
