import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { stepStyles } from './step.styles.js'

export type StepState = 'completed' | 'current' | 'further'
export type StepSize = 'desktop' | 'mobile'

const completedIcon = svg`
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9" fill="#5e8b7f" stroke="#5e8b7f" stroke-width="2"/>
    <path d="M6 10l3 3 5-5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const currentIcon = svg`
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9" fill="#e27f00" stroke="#e27f00" stroke-width="2"/>
    <path d="M6 10l3 3 5-5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const furtherIcon = svg`
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9" fill="#ede2d6" stroke="#d1d0d0" stroke-width="2"/>
    <path d="M6 10l3 3 5-5" stroke="#8a8686" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

@customElement('mellow-step')
export class MellowStep extends LitElement {
  static override styles = [stepStyles]

  /** Step state. */
  @property({ reflect: true })
  state: StepState = 'further'

  /** Display size. */
  @property({ reflect: true })
  size: StepSize = 'desktop'

  /** Step title text. */
  @property()
  title = ''

  /** Step subtitle text. */
  @property()
  subtitle = ''

  /** Whether to show the connecting line before this step. */
  @property({ type: Boolean, attribute: 'show-line' })
  showLine = true

  private get defaultIcon() {
    switch (this.state) {
      case 'completed':
        return completedIcon
      case 'current':
        return currentIcon
      default:
        return furtherIcon
    }
  }

  override render() {
    return html`
      ${this.showLine
        ? html`<div class="line"><div class="line-bar"></div></div>`
        : nothing}
      <div class="icon-frame">
        <div class="icon">
          <slot name="icon">${this.defaultIcon}</slot>
        </div>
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
    'mellow-step': MellowStep
  }
}
