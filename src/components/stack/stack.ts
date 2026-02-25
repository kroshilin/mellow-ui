import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { stackStyles } from './stack.styles.js'

export type StackDirection = 'row' | 'column'
export type StackGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type StackAlign = 'start' | 'center' | 'end' | 'stretch'
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around'

@customElement('mellow-stack')
export class MellowStack extends LitElement {
  static override styles = [stackStyles]

  @property({ reflect: true })
  direction: StackDirection = 'column'

  @property({ reflect: true })
  gap: StackGap = 'md'

  @property({ reflect: true })
  align: StackAlign = 'stretch'

  @property({ reflect: true })
  justify: StackJustify = 'start'

  @property({ type: Boolean, reflect: true })
  wrap = false

  override render() {
    return html`<slot></slot>`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-stack': MellowStack
  }
}
