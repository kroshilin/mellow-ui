import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { stepTimelineStyles } from './step-timeline.styles.js'

export type StepTimelineDirection = 'horizontal' | 'vertical'
export type StepTimelinePosition = 'first' | 'middle' | 'last' | 'universal'

@customElement('mellow-step-timeline')
export class MellowStepTimeline extends LitElement {
  static override styles = [stepTimelineStyles]

  /** Direction of the timeline layout. */
  @property({ reflect: true })
  direction: StepTimelineDirection = 'horizontal'

  /** Position within a vertical timeline (determines connector lines). */
  @property({ reflect: true })
  position: StepTimelinePosition = 'universal'

  /** Step title text. */
  @property({ attribute: 'title' })
  override title = ''

  /** Step subtitle text. */
  @property()
  subtitle = ''

  private get _showConnectorBefore(): boolean {
    return this.direction === 'vertical' && this.position !== 'first' && this.position !== 'universal'
  }

  private get _showConnectorAfter(): boolean {
    return this.direction === 'vertical' && this.position !== 'last' && this.position !== 'universal'
  }

  override render() {
    return html`
      <div class="divider">
        ${this._showConnectorBefore
          ? html`<div class="connector-before"></div>`
          : nothing}
        <div class="dot"></div>
        ${this._showConnectorAfter
          ? html`<div class="connector-after"></div>`
          : nothing}
      </div>
      <div class="text">
        ${this.title
          ? html`<p class="title">${this.title}</p>`
          : nothing}
        ${this.subtitle
          ? html`<p class="subtitle">${this.subtitle}</p>`
          : nothing}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-step-timeline': MellowStepTimeline
  }
}
