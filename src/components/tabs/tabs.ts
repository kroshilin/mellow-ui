import { LitElement, html, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { tabsStyles } from './tabs.styles.js'
import type { MellowTab } from './tab.js'
import type { MellowTabPanel } from './tab-panel.js'

export type TabsSize = 'lg' | 'md' | 'sm'

@customElement('mellow-tabs')
export class MellowTabs extends LitElement {
  static override styles = [tabsStyles]

  @property({ type: Number })
  selected = 0

  @property({ reflect: true })
  size: TabsSize = 'lg'

  @property({ type: Boolean, reflect: true })
  settings = false

  @state()
  private _tabs: MellowTab[] = []

  @state()
  private _panels: MellowTabPanel[] = []

  private _getTabs(): MellowTab[] {
    return Array.from(this.querySelectorAll('mellow-tab'))
  }

  private _getPanels(): MellowTabPanel[] {
    return Array.from(this.querySelectorAll('mellow-tab-panel'))
  }

  override firstUpdated(): void {
    this._syncSlottedChildren()
    this._syncSelection()
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('selected')) {
      this._syncSelection()
    }
  }

  private _syncSlottedChildren(): void {
    this._tabs = this._getTabs()
    this._panels = this._getPanels()
  }

  private _handleSlotChange(): void {
    this._syncSlottedChildren()
    this._syncSelection()
  }

  private _syncSelection(): void {
    const tabs = this._tabs
    const panels = this._panels

    tabs.forEach((tab, i) => {
      tab.selected = i === this.selected
    })

    panels.forEach((panel, i) => {
      panel.active = i === this.selected
    })
  }

  private _selectTab(index: number): void {
    if (this._tabs[index]?.disabled) return

    this.selected = index
    this._syncSelection()

    this.dispatchEvent(new CustomEvent('mellow-tab-change', {
      detail: { index },
      bubbles: true,
      composed: true,
    }))
  }

  private _handleKeydown(e: KeyboardEvent): void {
    const tabs = this._tabs
    if (tabs.length === 0) return

    let newIndex = this.selected

    if (e.key === 'ArrowRight') {
      e.preventDefault()
      newIndex = this._findNextEnabled(this.selected, 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      newIndex = this._findNextEnabled(this.selected, -1)
    } else {
      return
    }

    if (newIndex !== this.selected) {
      this._selectTab(newIndex)
      const tabButtons = this.shadowRoot?.querySelectorAll<HTMLButtonElement>('.tab')
      tabButtons?.[newIndex]?.focus()
    }
  }

  private _findNextEnabled(current: number, direction: number): number {
    const tabs = this._tabs
    const len = tabs.length
    let index = current

    for (let i = 0; i < len - 1; i++) {
      index = (index + direction + len) % len
      if (!tabs[index].disabled) {
        return index
      }
    }

    return current
  }

  private _renderTabContent(tab: MellowTab) {
    const config = tab.configuration
    const hasLabel = config !== 'icon-only'
    const hasIconBefore = config === 'icon-label' || config === 'icon-only'
    const hasIconAfter = config === 'label-icon'
    const hasCounter = config === 'label-counter'

    return html`
      ${hasIconBefore ? html`<span class="tab-icon"><slot name="icon-${this._tabs.indexOf(tab)}"></slot></span>` : nothing}
      ${hasLabel ? html`<span class="tab-label">${tab.label}</span>` : nothing}
      ${hasIconAfter ? html`<span class="tab-icon"><slot name="icon-${this._tabs.indexOf(tab)}"></slot></span>` : nothing}
      ${hasCounter && tab.counter !== undefined ? html`<span class="tab-counter">${tab.counter}</span>` : nothing}
    `
  }

  override render() {
    return html`
      <div class="tablist" role="tablist" @keydown=${this._handleKeydown}>
        ${this._tabs.map((tab, i) => {
          const tabClasses = {
            'tab': true,
            'selected': i === this.selected,
            'icon-only': tab.configuration === 'icon-only',
          }
          return html`
            ${this.settings && i === 1 ? html`<div class="settings-spacer"></div>` : nothing}
            <button
              class=${classMap(tabClasses)}
              role="tab"
              aria-selected=${i === this.selected ? 'true' : 'false'}
              aria-controls=${`panel-${i}`}
              tabindex=${i === this.selected ? '0' : '-1'}
              ?disabled=${tab.disabled}
              @click=${() => this._selectTab(i)}
            >${this._renderTabContent(tab)}</button>
          `
        })}
      </div>
      <slot @slotchange=${this._handleSlotChange}></slot>
      ${this._panels.map((_, i) => html`
        <span id=${`panel-${i}`} role="tabpanel" style="display:none"></span>
      `)}
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-tabs': MellowTabs
  }
}
