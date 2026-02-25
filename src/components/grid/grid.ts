import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { gridStyles } from './grid.styles.js'

export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type GridAlign = 'start' | 'center' | 'end' | 'stretch'

@customElement('mellow-grid')
export class MellowGrid extends LitElement {
  static override styles = [gridStyles]

  @property()
  columns: number | string = 1

  @property({ reflect: true })
  gap: GridGap = 'md'

  @property({ reflect: true })
  align: GridAlign = 'stretch'

  private _getTemplateColumns(): string {
    if (typeof this.columns === 'number') {
      return `repeat(${this.columns}, 1fr)`
    }
    const parsed = Number(this.columns)
    if (!Number.isNaN(parsed)) {
      return `repeat(${parsed}, 1fr)`
    }
    return this.columns
  }

  override render() {
    return html`
      <slot
        style="display:contents"
      ></slot>
    `
  }

  override updated() {
    this.style.gridTemplateColumns = this._getTemplateColumns()
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-grid': MellowGrid
  }
}
