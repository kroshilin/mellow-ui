import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { paginationStyles } from './pagination.styles.js'

const chevronLeft = svg`
  <svg class="chevron-icon" viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M10 12L6 8l4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const chevronRight = svg`
  <svg class="chevron-icon" viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

export type PaginationType = 'default' | 'icons' | 'prev-next'

type PageItem =
  | { type: 'page'; value: number }
  | { type: 'ellipsis'; key: string }

@customElement('mellow-pagination')
export class MellowPagination extends LitElement {
  static override styles = [paginationStyles]

  /** Total number of items across all pages */
  @property({ type: Number })
  total = 0

  /** Currently active page (1-based) */
  @property({ type: Number })
  page = 1

  /** Number of items per page */
  @property({ type: Number, attribute: 'page-size' })
  pageSize = 10

  /** Number of sibling pages to show on each side of the current page */
  @property({ type: Number, attribute: 'sibling-count' })
  siblingCount = 1

  /** Display type: default (text labels), icons (chevron arrows), prev-next (only prev/next, no pages) */
  @property({ type: String, reflect: true })
  type: PaginationType = 'default'

  private get _totalPages(): number {
    return Math.ceil(this.total / this.pageSize)
  }

  private _buildPageRange(): PageItem[] {
    const totalPages = this._totalPages
    if (totalPages <= 0) return []

    const maxVisibleWithoutEllipsis = this.siblingCount * 2 + 3
    if (totalPages <= maxVisibleWithoutEllipsis) {
      return Array.from({ length: totalPages }, (_, i) => ({
        type: 'page' as const,
        value: i + 1,
      }))
    }

    const current = this.page
    const sibling = this.siblingCount

    const rangeStart = Math.max(2, current - sibling)
    const rangeEnd = Math.min(totalPages - 1, current + sibling)

    const items: PageItem[] = []

    items.push({ type: 'page', value: 1 })

    if (rangeStart > 2) {
      items.push({ type: 'ellipsis', key: 'left' })
    }

    for (let i = rangeStart; i <= rangeEnd; i++) {
      items.push({ type: 'page', value: i })
    }

    if (rangeEnd < totalPages - 1) {
      items.push({ type: 'ellipsis', key: 'right' })
    }

    if (totalPages > 1) {
      items.push({ type: 'page', value: totalPages })
    }

    return items
  }

  private _handlePageClick(newPage: number): void {
    if (newPage < 1 || newPage > this._totalPages || newPage === this.page) return

    this.page = newPage
    this.dispatchEvent(new CustomEvent('mellow-page-change', {
      detail: { page: this.page },
      bubbles: true,
      composed: true,
    }))
  }

  private _renderPrevButton() {
    const isFirst = this.page === 1
    const useIcon = this.type === 'icons'

    const classes = {
      'page-item': true,
      'page-item--nav': true,
      'page-item--icon': useIcon,
    }

    return html`
      <button
        class=${classMap(classes)}
        aria-label="Previous page"
        ?disabled=${isFirst}
        @click=${() => this._handlePageClick(this.page - 1)}
      >${useIcon ? chevronLeft : 'Previous'}</button>
    `
  }

  private _renderNextButton() {
    const totalPages = this._totalPages
    const isLast = this.page === totalPages
    const useIcon = this.type === 'icons'

    const classes = {
      'page-item': true,
      'page-item--nav': true,
      'page-item--icon': useIcon,
    }

    return html`
      <button
        class=${classMap(classes)}
        aria-label="Next page"
        ?disabled=${isLast}
        @click=${() => this._handlePageClick(this.page + 1)}
      >${useIcon ? chevronRight : 'Next'}</button>
    `
  }

  private _renderPageItems() {
    const items = this._buildPageRange()

    return items.map(item => {
      if (item.type === 'ellipsis') {
        return html`
          <span
            class="page-item page-item--ellipsis"
            aria-hidden="true"
          >&hellip;</span>
        `
      }

      const isActive = item.value === this.page

      const classes = {
        'page-item': true,
        'page-item--active': isActive,
        'page-item--current': !isActive && item.value === this.page,
      }

      return html`
        <button
          class=${classMap(classes)}
          aria-label="Page ${item.value}"
          aria-current=${isActive ? 'page' : nothing}
          @click=${() => this._handlePageClick(item.value)}
        >${item.value}</button>
      `
    })
  }

  override render() {
    const totalPages = this._totalPages
    if (totalPages <= 0) return nothing

    if (this.type === 'prev-next') {
      return html`
        <nav aria-label="Pagination">
          ${this._renderPrevButton()}
          ${this._renderNextButton()}
        </nav>
      `
    }

    return html`
      <nav aria-label="Pagination">
        ${this._renderPrevButton()}
        ${this._renderPageItems()}
        ${this._renderNextButton()}
      </nav>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-pagination': MellowPagination
  }
}
