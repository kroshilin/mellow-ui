import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { map } from 'lit/directives/map.js'
import { stepperDotsStyles } from './stepper-dots.styles.js'

@customElement('mellow-stepper-dots')
export class MellowStepperDots extends LitElement {
  static override styles = [stepperDotsStyles]

  /** Current step (0-based). Dots up to and including this index are filled. */
  @property({ type: Number, reflect: true })
  current = 0

  /** Total number of dots. Must be at least 3. */
  @property({ type: Number, reflect: true, attribute: 'total-steps' })
  totalSteps = 7

  /** Accessible label for the stepper. */
  @property()
  label = ''

  private get clampedTotal(): number {
    return Math.max(3, this.totalSteps)
  }

  private get clampedCurrent(): number {
    return Math.min(Math.max(0, this.current), this.clampedTotal - 1)
  }

  override render() {
    const total = this.clampedTotal
    const current = this.clampedCurrent
    const dots = Array.from({ length: total }, (_, i) => i)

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
          dots,
          (i) => html`
            <div
              class="dot"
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
    'mellow-stepper-dots': MellowStepperDots
  }
}
