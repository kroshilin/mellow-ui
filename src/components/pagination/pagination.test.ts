import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowPagination } from './pagination.js'
import './pagination.js'

describe('mellow-pagination', () => {
  it('renders a nav element', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="1"></mellow-pagination>`
    )
    const nav = el.shadowRoot!.querySelector('nav')
    expect(nav).to.exist
  })

  it('has aria-label="Pagination" on nav', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="1"></mellow-pagination>`
    )
    const nav = el.shadowRoot!.querySelector('nav')!
    expect(nav.getAttribute('aria-label')).to.equal('Pagination')
  })

  it('shows correct page count', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page-size="10"></mellow-pagination>`
    )
    const pageButtons = el.shadowRoot!.querySelectorAll('.page-item:not(.page-item--nav):not(.page-item--ellipsis)')
    expect(pageButtons.length).to.equal(5)
  })

  it('highlights the active page', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="3" page-size="10"></mellow-pagination>`
    )
    const active = el.shadowRoot!.querySelector('.page-item--active')
    expect(active).to.exist
    expect(active!.textContent!.trim()).to.equal('3')
  })

  it('sets aria-current="page" on active page', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="2" page-size="10"></mellow-pagination>`
    )
    const active = el.shadowRoot!.querySelector('[aria-current="page"]')
    expect(active).to.exist
    expect(active!.textContent!.trim()).to.equal('2')
  })

  it('fires mellow-page-change on page click', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="1" page-size="10"></mellow-pagination>`
    )
    const pageItems = el.shadowRoot!.querySelectorAll(
      '.page-item:not(.page-item--nav):not(.page-item--ellipsis)'
    )
    const secondPageBtn = pageItems[1] as HTMLButtonElement

    setTimeout(() => secondPageBtn.click())
    const event = await oneEvent(el, 'mellow-page-change')
    expect(event).to.exist
    expect((event as CustomEvent).detail.page).to.equal(2)
  })

  it('disables prev button on first page', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="1" page-size="10"></mellow-pagination>`
    )
    const prevBtn = el.shadowRoot!.querySelector('.page-item--nav') as HTMLButtonElement
    expect(prevBtn.disabled).to.be.true
  })

  it('disables next button on last page', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="5" page-size="10"></mellow-pagination>`
    )
    const navButtons = el.shadowRoot!.querySelectorAll('.page-item--nav')
    const nextBtn = navButtons[navButtons.length - 1] as HTMLButtonElement
    expect(nextBtn.disabled).to.be.true
  })

  it('shows ellipsis for many pages', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="200" page="10" page-size="10"></mellow-pagination>`
    )
    const ellipses = el.shadowRoot!.querySelectorAll('.page-item--ellipsis')
    expect(ellipses.length).to.be.greaterThan(0)
  })

  it('does not render when total is zero', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="0" page="1"></mellow-pagination>`
    )
    const nav = el.shadowRoot!.querySelector('nav')
    expect(nav).to.not.exist
  })

  it('does not fire event when clicking current page', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="2" page-size="10"></mellow-pagination>`
    )
    let eventFired = false
    el.addEventListener('mellow-page-change', () => { eventFired = true })
    const active = el.shadowRoot!.querySelector('.page-item--active') as HTMLButtonElement
    active.click()
    await new Promise(resolve => setTimeout(resolve, 50))
    expect(eventFired).to.be.false
  })

  // Type: icons
  describe('type="icons"', () => {
    it('renders chevron icons instead of text labels', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="50" page="1" page-size="10" type="icons"></mellow-pagination>`
      )
      const navButtons = el.shadowRoot!.querySelectorAll('.page-item--nav')
      expect(navButtons.length).to.equal(2)
      const prevBtn = navButtons[0]
      expect(prevBtn.querySelector('svg')).to.exist
      expect(prevBtn.classList.contains('page-item--icon')).to.be.true
    })

    it('still shows page numbers', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="30" page="2" page-size="10" type="icons"></mellow-pagination>`
      )
      const pageItems = el.shadowRoot!.querySelectorAll(
        '.page-item:not(.page-item--nav):not(.page-item--ellipsis)'
      )
      expect(pageItems.length).to.equal(3)
    })
  })

  // Type: prev-next
  describe('type="prev-next"', () => {
    it('renders only prev and next buttons', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="50" page="2" page-size="10" type="prev-next"></mellow-pagination>`
      )
      const navButtons = el.shadowRoot!.querySelectorAll('.page-item--nav')
      expect(navButtons.length).to.equal(2)
      const pageItems = el.shadowRoot!.querySelectorAll(
        '.page-item:not(.page-item--nav)'
      )
      expect(pageItems.length).to.equal(0)
    })

    it('shows Previous and Next labels', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="50" page="2" page-size="10" type="prev-next"></mellow-pagination>`
      )
      const navButtons = el.shadowRoot!.querySelectorAll('.page-item--nav')
      expect(navButtons[0].textContent!.trim()).to.equal('Previous')
      expect(navButtons[1].textContent!.trim()).to.equal('Next')
    })

    it('disables prev on first page', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="50" page="1" page-size="10" type="prev-next"></mellow-pagination>`
      )
      const prevBtn = el.shadowRoot!.querySelector('.page-item--nav') as HTMLButtonElement
      expect(prevBtn.disabled).to.be.true
    })

    it('disables next on last page', async () => {
      const el = await fixture<MellowPagination>(
        html`<mellow-pagination total="50" page="5" page-size="10" type="prev-next"></mellow-pagination>`
      )
      const navButtons = el.shadowRoot!.querySelectorAll('.page-item--nav')
      const nextBtn = navButtons[1] as HTMLButtonElement
      expect(nextBtn.disabled).to.be.true
    })
  })

  it('is accessible', async () => {
    const el = await fixture<MellowPagination>(
      html`<mellow-pagination total="50" page="3" page-size="10"></mellow-pagination>`
    )
    await expect(el).to.be.accessible()
  })
})
