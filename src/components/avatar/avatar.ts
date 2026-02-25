import { LitElement, html, svg } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { avatarStyles } from './avatar.styles.js'

export type AvatarSize = 'sm' | 'md' | 'lg'

const userIcon = svg`
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
  </svg>
`

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/)
  const letters = words.slice(0, 2).map((w) => w.charAt(0))
  return letters.join('')
}

@customElement('mellow-avatar')
export class MellowAvatar extends LitElement {
  static override styles = [avatarStyles]

  @property()
  src = ''

  @property()
  alt = ''

  @property()
  name = ''

  @property({ reflect: true })
  size: AvatarSize = 'md'

  @state()
  private _imgError = false

  private _handleImgError(): void {
    this._imgError = true
  }

  private _renderContent() {
    if (this.src && !this._imgError) {
      return html`<img
        src=${this.src}
        alt=${this.alt || this.name}
        @error=${this._handleImgError}
      />`
    }

    if (this.name) {
      return html`<span class="initials">${getInitials(this.name)}</span>`
    }

    return html`<span class="fallback-icon">${userIcon}</span>`
  }

  override render() {
    const label = this.alt || this.name || 'avatar'

    return html`
      <div class="avatar" role="img" aria-label=${label}>
        ${this._renderContent()}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-avatar': MellowAvatar
  }
}
