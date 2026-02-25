import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowDropdown } from './dropdown.js'
import type { MellowDropdownItem } from './dropdown-item.js'
import './dropdown.js'
import './dropdown-item.js'

describe('mellow-dropdown', () => {
  it('is hidden by default', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const menu = el.shadowRoot!.querySelector('.menu')!
    expect(menu.classList.contains('open')).to.be.false
  })

  it('opens on trigger click', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete
    const menu = el.shadowRoot!.querySelector('.menu')!
    expect(menu.classList.contains('open')).to.be.true
  })

  it('has role=menu on the menu container', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const menu = el.shadowRoot!.querySelector('.menu')!
    expect(menu.getAttribute('role')).to.equal('menu')
  })

  it('closes on Escape key', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.open).to.be.true

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await el.updateComplete
    expect(el.open).to.be.false
  })

  it('fires mellow-select when item is clicked', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Cut</mellow-dropdown-item>
        <mellow-dropdown-item>Copy</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const items = el.querySelectorAll('mellow-dropdown-item')
    setTimeout(() => items[1].click())
    const event = await oneEvent(el, 'mellow-select')
    expect((event as CustomEvent).detail.value).to.equal('Copy')
  })

  it('closes on outside click', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete
    expect(el.open).to.be.true

    document.body.click()
    await el.updateComplete
    expect(el.open).to.be.false
  })

  it('does not fire mellow-select for disabled item', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item disabled>Disabled</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    let fired = false
    el.addEventListener('mellow-select', () => { fired = true })
    const items = el.querySelectorAll('mellow-dropdown-item')
    items[0].click()
    await el.updateComplete
    expect(fired).to.be.false
    expect(el.open).to.be.true
  })

  it('reflects placement attribute', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown placement="top-end">
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    expect(el.placement).to.equal('top-end')
    const menu = el.shadowRoot!.querySelector('.menu')!
    expect(menu.classList.contains('top-end')).to.be.true
  })

  it('dropdown item has role=menuitem', async () => {
    await fixture(html`<mellow-dropdown-item>Test</mellow-dropdown-item>`)
    const item = document.querySelector('mellow-dropdown-item')!
    const menuitem = item.shadowRoot!.querySelector('[role="menuitem"]')
    expect(menuitem).to.exist
  })

  it('renders search input when searchable is true', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown searchable>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')
    expect(searchInput).to.exist
  })

  it('does not render search input when searchable is false', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')
    expect(searchInput).to.not.exist
  })

  it('fires mellow-search event on search input', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown searchable>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Apple</mellow-dropdown-item>
        <mellow-dropdown-item>Banana</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const searchInput = el.shadowRoot!.querySelector('.search-input')! as HTMLInputElement
    setTimeout(() => {
      searchInput.value = 'App'
      searchInput.dispatchEvent(new Event('input', { bubbles: true }))
    })
    const event = await oneEvent(el, 'mellow-search')
    expect((event as CustomEvent).detail.query).to.equal('App')
  })

  it('dropdown item supports selected state', async () => {
    const el = await fixture<MellowDropdownItem>(html`
      <mellow-dropdown-item selected>Selected Item</mellow-dropdown-item>
    `)
    expect(el.selected).to.be.true
    const item = el.shadowRoot!.querySelector('.item')!
    expect(item.classList.contains('selected')).to.be.true
  })

  it('dropdown item supports highlighted state', async () => {
    const el = await fixture<MellowDropdownItem>(html`
      <mellow-dropdown-item .highlighted=${true}>Highlighted Item</mellow-dropdown-item>
    `)
    const item = el.shadowRoot!.querySelector('.item')!
    expect(item.classList.contains('highlighted')).to.be.true
  })

  it('dropdown item supports size=xs', async () => {
    const el = await fixture<MellowDropdownItem>(html`
      <mellow-dropdown-item size="xs">Small Item</mellow-dropdown-item>
    `)
    expect(el.size).to.equal('xs')
    expect(el.getAttribute('size')).to.equal('xs')
  })

  it('dropdown item supports prefix and suffix slots', async () => {
    const el = await fixture<MellowDropdownItem>(html`
      <mellow-dropdown-item>
        <span slot="prefix">P</span>
        Main text
        <span slot="suffix">S</span>
      </mellow-dropdown-item>
    `)
    const prefixSlot = el.shadowRoot!.querySelector('slot[name="prefix"]') as HTMLSlotElement
    const suffixSlot = el.shadowRoot!.querySelector('slot[name="suffix"]') as HTMLSlotElement
    expect(prefixSlot).to.exist
    expect(suffixSlot).to.exist
  })

  it('renders items within an items wrapper', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const itemsWrapper = el.shadowRoot!.querySelector('.items')
    expect(itemsWrapper).to.exist
  })

  it('supports action slot for button cell', async () => {
    const el = await fixture<MellowDropdown>(html`
      <mellow-dropdown>
        <button slot="trigger">Open</button>
        <button slot="action">+ Add</button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
      </mellow-dropdown>
    `)
    const trigger = el.shadowRoot!.querySelector('.trigger')! as HTMLElement
    trigger.click()
    await el.updateComplete

    const actionSlot = el.shadowRoot!.querySelector('slot[name="action"]') as HTMLSlotElement
    expect(actionSlot).to.exist
  })
})
