import { LitElement, html, svg, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js'
import { tableStyles } from './table.styles.js'

export type TableSize = 'm' | 'l'

export interface TableColumn {
  key: string
  label: string
  width?: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}

const sortAscIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M8 4l4 5H4z" fill="currentColor"/>
  </svg>
`

const sortDescIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M8 12l4-5H4z" fill="currentColor"/>
  </svg>
`

const sortNeutralIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M8 3l3 4H5z" fill="currentColor" opacity="0.3"/>
    <path d="M8 13l3-4H5z" fill="currentColor" opacity="0.3"/>
  </svg>
`

const chevronLeftIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M10 12L6 8l4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const chevronRightIcon = svg`
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

const chevronDownIcon = svg`
  <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
    <path d="M6 8l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

@customElement('mellow-table')
export class MellowTable extends LitElement {
  static override styles = [tableStyles]

  @property({ attribute: false })
  columns: TableColumn[] = []

  @property({ attribute: false })
  data: Array<Record<string, unknown>> = []

  @property({ type: Boolean, reflect: true })
  striped = false

  @property({ type: Boolean, reflect: true })
  hoverable = false

  @property({ type: Boolean, reflect: true })
  bordered = false

  @property({ reflect: true })
  size: TableSize = 'm'

  @property({ attribute: false })
  selectedRows: Set<number> = new Set()

  @property({ type: Boolean, attribute: 'show-footer' })
  showFooter = false

  @property({ type: Number, attribute: 'page-size' })
  pageSize = 50

  @property({ type: Number, attribute: 'current-page' })
  currentPage = 1

  @property({ type: Number, attribute: 'total-rows' })
  totalRows = 0

  @property({ type: String, attribute: 'empty-text' })
  emptyText = 'No data available'

  @state()
  private _sortColumn = ''

  @state()
  private _sortDirection: 'asc' | 'desc' = 'asc'

  private _handleSort(column: TableColumn): void {
    if (!column.sortable) return

    const direction: 'asc' | 'desc' =
      this._sortColumn === column.key && this._sortDirection === 'asc'
        ? 'desc'
        : 'asc'

    this._sortColumn = column.key
    this._sortDirection = direction

    this.dispatchEvent(new CustomEvent('mellow-sort', {
      detail: { column: column.key, direction },
      bubbles: true,
      composed: true,
    }))
  }

  private _handlePageChange(page: number): void {
    const totalPages = Math.ceil(this.totalRows / this.pageSize)
    if (page < 1 || page > totalPages) return

    this.dispatchEvent(new CustomEvent('mellow-page-change', {
      detail: { page },
      bubbles: true,
      composed: true,
    }))
  }

  private _handlePageSizeChange(): void {
    this.dispatchEvent(new CustomEvent('mellow-page-size-change', {
      detail: { pageSize: this.pageSize },
      bubbles: true,
      composed: true,
    }))
  }

  private _renderSortIcon(column: TableColumn) {
    if (!column.sortable) return nothing

    if (this._sortColumn !== column.key) {
      return html`<span class="sort-icon">${sortNeutralIcon}</span>`
    }

    return html`<span class="sort-icon">
      ${this._sortDirection === 'asc' ? sortAscIcon : sortDescIcon}
    </span>`
  }

  private _renderFooter() {
    if (!this.showFooter) return nothing

    const totalPages = Math.ceil(this.totalRows / this.pageSize)
    const startRow = (this.currentPage - 1) * this.pageSize + 1
    const endRow = Math.min(this.currentPage * this.pageSize, this.totalRows)

    return html`
      <div class="table-footer" role="navigation" aria-label="Table pagination">
        <div class="footer-pagination">
          <span class="footer-info">
            Showing <span class="highlight">${startRow}</span>-<span class="highlight">${endRow}</span> of <span class="highlight">${this.totalRows}</span>
          </span>
          <button
            class="footer-rows"
            @click=${this._handlePageSizeChange}
            aria-label="Rows per page: ${this.pageSize}"
          >
            Rows ${this.pageSize}
            ${chevronDownIcon}
          </button>
          <div class="footer-nav">
            <button
              class="footer-nav-btn"
              ?disabled=${this.currentPage <= 1}
              @click=${() => this._handlePageChange(this.currentPage - 1)}
              aria-label="Previous page"
            >
              ${chevronLeftIcon}
            </button>
            <button
              class="footer-nav-btn"
              ?disabled=${this.currentPage >= totalPages}
              @click=${() => this._handlePageChange(this.currentPage + 1)}
              aria-label="Next page"
            >
              ${chevronRightIcon}
            </button>
          </div>
        </div>
      </div>
    `
  }

  private _isRowSelected(index: number): boolean {
    return this.selectedRows.has(index)
  }

  override render() {
    return html`
      <table role="table">
        <thead>
          <tr>
            ${this.columns.map(col => {
              const isSorted = this._sortColumn === col.key
              return html`
                <th
                  class=${classMap({
                    sortable: !!col.sortable,
                    sorted: isSorted,
                  })}
                  style=${col.width ? `width: ${col.width}` : ''}
                  @click=${col.sortable ? () => this._handleSort(col) : nothing}
                  @keydown=${col.sortable ? (e: KeyboardEvent) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      this._handleSort(col)
                    }
                  } : nothing}
                  tabindex=${col.sortable ? '0' : nothing}
                  role=${col.sortable ? 'button' : nothing}
                  aria-sort=${isSorted
                    ? this._sortDirection === 'asc' ? 'ascending' : 'descending'
                    : 'none'}
                >
                  <div class="th-content">
                    <span class="th-label">${col.label}</span>
                  </div>
                  ${this._renderSortIcon(col)}
                </th>
              `
            })}
          </tr>
        </thead>
        <tbody>
          ${this.data.length === 0
            ? html`
              <tr class="empty-row">
                <td colspan=${this.columns.length}>${this.emptyText}</td>
              </tr>
            `
            : this.data.map((row, index) => html`
              <tr class=${classMap({ selected: this._isRowSelected(index) })}>
                ${this.columns.map(col => html`
                  <td style=${col.align ? `text-align: ${col.align}` : ''}>${row[col.key] ?? ''}</td>
                `)}
              </tr>
            `)
          }
        </tbody>
      </table>
      ${this._renderFooter()}
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mellow-table': MellowTable
  }
}
