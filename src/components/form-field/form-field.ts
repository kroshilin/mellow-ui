import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { formFieldStyles } from './form-field.styles.js'

let nextId = 0

@customElement('mellow-form-field')
export class MellowFormField extends LitElement {
  static override styles = [formFieldStyles]

  @property()
  label = ''

  @property()
  error = ''

  @property()
  hint = ''

  @property({ type: Boolean, reflect: true })
  required = false

  private readonly _fieldId = `mellow-ff-${nextId++}`

  override render() {
    const hasError = Boolean(this.error)
    const hasHint = Boolean(this.hint)
    const hasLabel = Boolean(this.label)

    return html`
      <div class="wrapper">
        ${hasLabel
          ? html`
            <label class="label" for=${this._fieldId}>
              <slot name="label">${this.label}</slot>${this.required
                ? html`<span class="required-indicator" aria-hidden="true">*</span>`
                : nothing}
            </label>`
          : nothing}
        <div class="content">
          <slot></slot>
        </div>
        ${hasError
          ? html`<div class="error" id=${`${this._fieldId}-error`} role="alert">
              <slot name="error">${this.error}</slot>
            </div>`
          : hasHint
            ? html`<div class="hint" id=${`${this._fieldId}-hint`}>
                <slot name="hint">${this.hint}</slot>
              </div>`
            : nothing}
      </div>
    `
  }

  get fieldId(): string {
    return this._fieldId
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-form-field': MellowFormField
  }
}
