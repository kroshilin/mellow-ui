import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state, query } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { inputStyles } from './input.styles.js'

export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
export type InputSize = 'sm' | 'md' | 'xl'

const clearIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>
`

@customElement('mellow-input')
export class MellowInput extends LitElement {
  static override styles = [inputStyles]

  @property()
  type: InputType = 'text'

  @property({ reflect: true })
  size: InputSize = 'sm'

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

  @property({ type: Boolean })
  clearable = false

  @state()
  private _focused = false

  @query('input')
  private _input!: HTMLInputElement

  private _handleInput(): void {
    this.value = this._input.value
    this.dispatchEvent(new CustomEvent('mellow-input', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleChange(): void {
    this.value = this._input.value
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

  private _handleClear(): void {
    this.value = ''
    this._input.value = ''
    this._input.focus()
    this.dispatchEvent(new CustomEvent('mellow-input', {
      detail: { value: '' },
      bubbles: true,
      composed: true,
    }))
    this.dispatchEvent(new CustomEvent('mellow-change', {
      detail: { value: '' },
      bubbles: true,
      composed: true,
    }))
  }

  override render() {
    const helperId = this.error || this.helper ? 'helper-text' : undefined
    const containerClasses = {
      'input-container': true,
      'focused': this._focused,
    }

    return html`
      <div class="wrapper">
        ${this.label
          ? html`<label class="label" for="input">${this.label}</label>`
          : nothing}
        <div class="input-helper">
          <div class=${classMap(containerClasses)}>
            <slot name="icon-start"></slot>
            <input
              id="input"
              .type=${this.type}
              .value=${this.value}
              placeholder=${this.placeholder}
              ?disabled=${this.disabled}
              ?required=${this.required}
              aria-invalid=${this.error ? 'true' : 'false'}
              aria-describedby=${helperId ?? nothing}
              @input=${this._handleInput}
              @change=${this._handleChange}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
            />
            ${this.clearable && this.value
              ? html`<button class="clear-btn" @click=${this._handleClear} aria-label="Clear" type="button">${clearIcon}</button>`
              : nothing}
            <slot name="icon-end"></slot>
          </div>
          ${this.error
            ? html`<div class="helper" id="helper-text" role="alert">${this.error}</div>`
            : this.helper
              ? html`<div class="helper" id="helper-text">${this.helper}</div>`
              : nothing}
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-input': MellowInput
  }
}
