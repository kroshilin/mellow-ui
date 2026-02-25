import { LitElement, html, nothing } from 'lit'
import { customElement, property, state, query } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { textareaStyles } from './textarea.styles.js'

export type TextareaResize = 'none' | 'vertical' | 'both'

@customElement('mellow-textarea')
export class MellowTextarea extends LitElement {
  static override styles = [textareaStyles]

  @property()
  value = ''

  @property()
  placeholder = ''

  @property()
  label = ''

  @property({
    reflect: true,
    converter: {
      fromAttribute: (value: string | null) => value ?? '',
      toAttribute: (value: string) => value || null,
    },
  })
  error = ''

  @property()
  helper = ''

  @property({ type: Boolean, reflect: true })
  disabled = false

  @property({ type: Boolean, reflect: true })
  required = false

  @property({ type: Number })
  rows = 3

  @property()
  resize: TextareaResize = 'vertical'

  @property({ type: Number })
  maxlength = 0

  @state()
  private _focused = false

  @query('textarea')
  private _textarea!: HTMLTextAreaElement

  private _handleInput(): void {
    this.value = this._textarea.value
    this.dispatchEvent(new CustomEvent('mellow-input', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleChange(): void {
    this.value = this._textarea.value
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleFocus(): void {
    this._focused = true
  }

  private _handleBlur(): void {
    this._focused = false
  }

  override render() {
    const helperId = this.error || this.helper ? 'helper-text' : undefined
    const containerClasses = {
      'textarea-container': true,
      'focused': this._focused,
    }

    const hasHelperText = Boolean(this.error || this.helper)
    const showCharCount = this.maxlength > 0
    const charCountText = `${this.value.length} / ${this.maxlength}`

    return html`
      <div class="wrapper">
        ${this.label
          ? html`<label class="label" for="textarea">${this.label}</label>`
          : nothing}
        <div class="textarea-helper">
          <div class=${classMap(containerClasses)}>
            <textarea
              id="textarea"
              .value=${this.value}
              placeholder=${this.placeholder}
              ?disabled=${this.disabled}
              ?required=${this.required}
              rows=${this.rows}
              maxlength=${this.maxlength > 0 ? this.maxlength : nothing}
              style="resize: ${this.resize}"
              aria-invalid=${this.error ? 'true' : 'false'}
              aria-describedby=${helperId ?? nothing}
              @input=${this._handleInput}
              @change=${this._handleChange}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
            ></textarea>
          </div>
          ${hasHelperText || showCharCount
            ? html`
              <div class="helper-row">
                ${this.error
                  ? html`<div class="helper" id="helper-text" role="alert">${this.error}</div>`
                  : this.helper
                    ? html`<div class="helper" id="helper-text">${this.helper}</div>`
                    : html`<div></div>`}
                ${showCharCount
                  ? html`<span class="char-count">${charCountText}</span>`
                  : nothing}
              </div>
            `
            : nothing}
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-textarea': MellowTextarea
  }
}
