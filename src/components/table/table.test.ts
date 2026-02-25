import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowTable, TableColumn } from './table.js'
import './table.js'

const sampleColumns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
]

const sampleData = [
  { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob', email: 'bob@example.com', role: 'User' },
  { name: 'Charlie', email: 'charlie@example.com', role: 'Editor' },
]

describe('mellow-table', () => {
  it('renders a table element', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const table = el.shadowRoot!.querySelector('table')
    expect(table).to.exist
  })

  it('renders column headers', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const headers = el.shadowRoot!.querySelectorAll('thead th')
    expect(headers.length).to.equal(3)
    expect(headers[0].textContent!.trim()).to.equal('Name')
    expect(headers[1].textContent!.trim()).to.equal('Email')
    expect(headers[2].textContent!.trim()).to.equal('Role')
  })

  it('renders data rows', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const rows = el.shadowRoot!.querySelectorAll('tbody tr')
    expect(rows.length).to.equal(3)

    const firstRowCells = rows[0].querySelectorAll('td')
    expect(firstRowCells[0].textContent!.trim()).to.equal('Alice')
    expect(firstRowCells[1].textContent!.trim()).to.equal('alice@example.com')
    expect(firstRowCells[2].textContent!.trim()).to.equal('Admin')
  })

  it('applies striped attribute', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table striped></mellow-table>`)
    expect(el.striped).to.be.true
    expect(el.hasAttribute('striped')).to.be.true
  })

  it('applies hoverable attribute', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table hoverable></mellow-table>`)
    expect(el.hoverable).to.be.true
    expect(el.hasAttribute('hoverable')).to.be.true
  })

  it('applies bordered attribute', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table bordered></mellow-table>`)
    expect(el.bordered).to.be.true
    expect(el.hasAttribute('bordered')).to.be.true
  })

  it('defaults to size m', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    expect(el.size).to.equal('m')
    expect(el.getAttribute('size')).to.equal('m')
  })

  it('accepts size l', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table size="l"></mellow-table>`)
    expect(el.size).to.equal('l')
  })

  it('fires mellow-sort when a sortable column header is clicked', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email' },
    ]
    el.data = sampleData
    await el.updateComplete

    const sortableHeader = el.shadowRoot!.querySelector('thead th.sortable') as HTMLElement
    expect(sortableHeader).to.exist

    setTimeout(() => sortableHeader.click())
    const event = await oneEvent(el, 'mellow-sort')
    expect(event.detail.column).to.equal('name')
    expect(event.detail.direction).to.equal('asc')
  })

  it('toggles sort direction on repeated clicks', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = [
      { key: 'name', label: 'Name', sortable: true },
    ]
    el.data = sampleData
    await el.updateComplete

    const header = el.shadowRoot!.querySelector('thead th.sortable') as HTMLElement

    setTimeout(() => header.click())
    const firstEvent = await oneEvent(el, 'mellow-sort')
    expect(firstEvent.detail.direction).to.equal('asc')

    setTimeout(() => header.click())
    const secondEvent = await oneEvent(el, 'mellow-sort')
    expect(secondEvent.detail.direction).to.equal('desc')
  })

  it('applies sorted class to the active sort column', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
    ]
    el.data = sampleData
    await el.updateComplete

    const headers = el.shadowRoot!.querySelectorAll('thead th')
    headers[0].click()
    await el.updateComplete

    expect(headers[0].classList.contains('sorted')).to.be.true
    expect(headers[1].classList.contains('sorted')).to.be.false
  })

  it('supports keyboard activation on sortable headers', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = [
      { key: 'name', label: 'Name', sortable: true },
    ]
    el.data = sampleData
    await el.updateComplete

    const header = el.shadowRoot!.querySelector('thead th.sortable') as HTMLElement

    setTimeout(() => {
      header.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-sort')
    expect(event.detail.column).to.equal('name')
  })

  it('renders empty state text when data is empty', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = []
    await el.updateComplete

    const headers = el.shadowRoot!.querySelectorAll('thead th')
    expect(headers.length).to.equal(3)

    const emptyRow = el.shadowRoot!.querySelector('tbody tr.empty-row')
    expect(emptyRow).to.exist
    expect(emptyRow!.textContent!.trim()).to.equal('No data available')
  })

  it('renders custom empty text', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table empty-text="Nothing to display"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = []
    await el.updateComplete

    const emptyRow = el.shadowRoot!.querySelector('tbody tr.empty-row td')
    expect(emptyRow!.textContent!.trim()).to.equal('Nothing to display')
  })

  it('marks selected rows', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    el.selectedRows = new Set([0, 2])
    await el.updateComplete

    const rows = el.shadowRoot!.querySelectorAll('tbody tr')
    expect(rows[0].classList.contains('selected')).to.be.true
    expect(rows[1].classList.contains('selected')).to.be.false
    expect(rows[2].classList.contains('selected')).to.be.true
  })

  it('does not render footer by default', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const footer = el.shadowRoot!.querySelector('.table-footer')
    expect(footer).to.not.exist
  })

  it('renders footer when show-footer is set', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table show-footer total-rows="155" page-size="50" current-page="1"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const footer = el.shadowRoot!.querySelector('.table-footer')
    expect(footer).to.exist

    const info = footer!.querySelector('.footer-info')
    expect(info!.textContent).to.include('1')
    expect(info!.textContent).to.include('50')
    expect(info!.textContent).to.include('155')
  })

  it('fires mellow-page-change on prev/next click', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table show-footer total-rows="155" page-size="50" current-page="2"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const prevBtn = el.shadowRoot!.querySelector('.footer-nav-btn') as HTMLButtonElement
    setTimeout(() => prevBtn.click())
    const event = await oneEvent(el, 'mellow-page-change')
    expect(event.detail.page).to.equal(1)
  })

  it('disables prev button on first page', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table show-footer total-rows="155" page-size="50" current-page="1"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const prevBtn = el.shadowRoot!.querySelector('.footer-nav-btn') as HTMLButtonElement
    expect(prevBtn.disabled).to.be.true
  })

  it('disables next button on last page', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table show-footer total-rows="155" page-size="50" current-page="4"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    const navBtns = el.shadowRoot!.querySelectorAll('.footer-nav-btn') as NodeListOf<HTMLButtonElement>
    const nextBtn = navBtns[1]
    expect(nextBtn.disabled).to.be.true
  })

  it('supports column alignment', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = [
      { key: 'name', label: 'Name' },
      { key: 'amount', label: 'Amount', align: 'right' },
    ]
    el.data = [{ name: 'Alice', amount: '$100' }]
    await el.updateComplete

    const cells = el.shadowRoot!.querySelectorAll('tbody td')
    expect(cells[1].getAttribute('style')).to.include('text-align: right')
  })

  it('is accessible', async () => {
    const el = await fixture<MellowTable>(html`<mellow-table></mellow-table>`)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    await expect(el).to.be.accessible()
  })

  it('is accessible with footer', async () => {
    const el = await fixture<MellowTable>(html`
      <mellow-table show-footer total-rows="155" page-size="50" current-page="1"></mellow-table>
    `)
    el.columns = sampleColumns
    el.data = sampleData
    await el.updateComplete

    await expect(el).to.be.accessible({ ignoredRules: ['color-contrast'] })
  })
})
