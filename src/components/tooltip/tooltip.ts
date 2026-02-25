import { LitElement, html, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { tooltipStyles } from './tooltip.styles.js'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

let tooltipIdCounter = 0

@customElement('mellow-tooltip')
export class MellowTooltip extends LitElement {
  static override styles = [tooltipStyles]

  @property()
  content = ''

  @property()
  subtitle = ''

  @property({ reflect: true })
  placement: TooltipPlacement = 'top'

  @property({ type: Number })
  delay = 200

  @state()
  private _visible = false

  private _timerId: ReturnType<typeof setTimeout> | null = null

  private readonly _tooltipId = `mellow-tooltip-${++tooltipIdCounter}`

  override updated(changedProperties: Map<PropertyKey, unknown>): void {
    super.updated(changedProperties)
    if (changedProperties.has('subtitle')) {
      if (this.subtitle) {
        this.setAttribute('subtitle', this.subtitle)
      } else {
        this.removeAttribute('subtitle')
      }
    }
  }

  override connectedCallback(): void {
    super.connectedCallback()
    this.setAttribute('aria-describedby', this._tooltipId)
    this.addEventListener('mouseenter', this._handleShow)
    this.addEventListener('focusin', this._handleShow)
    this.addEventListener('mouseleave', this._handleHide)
    this.addEventListener('focusout', this._handleHide)
    this.addEventListener('keydown', this._handleKeydown)
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback()
    this._clearTimer()
    this.removeEventListener('mouseenter', this._handleShow)
    this.removeEventListener('focusin', this._handleShow)
    this.removeEventListener('mouseleave', this._handleHide)
    this.removeEventListener('focusout', this._handleHide)
    this.removeEventListener('keydown', this._handleKeydown)
  }

  private _handleShow = (): void => {
    this._clearTimer()
    this._timerId = setTimeout(() => {
      this._visible = true
    }, this.delay)
  }

  private _handleHide = (): void => {
    this._clearTimer()
    this._visible = false
  }

  private _handleKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      this._handleHide()
    }
  }

  private _clearTimer(): void {
    if (this._timerId !== null) {
      clearTimeout(this._timerId)
      this._timerId = null
    }
  }

  override render() {
    const classes = {
      tooltip: true,
      visible: this._visible,
      [this.placement]: true,
    }

    return html`
      <slot></slot>
      <div
        id=${this._tooltipId}
        class=${classMap(classes)}
        role="tooltip"
      >
        <div class="tooltip__body">
          <p class="tooltip__title">${this.content}</p>
          ${this.subtitle
            ? html`<p class="tooltip__subtitle">${this.subtitle}</p>`
            : nothing}
        </div>
        <div class="tooltip__arrow"></div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-tooltip': MellowTooltip
  }
}
