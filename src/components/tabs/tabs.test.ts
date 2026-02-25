import { html, fixture, expect, oneEvent } from '@open-wc/testing'
import type { MellowTabs } from './tabs.js'
import './tabs.js'
import './tab.js'
import './tab-panel.js'

function tabsTemplate(selectedIndex = 0) {
  return html`
    <mellow-tabs .selected=${selectedIndex}>
      <mellow-tab label="Tab One"></mellow-tab>
      <mellow-tab label="Tab Two"></mellow-tab>
      <mellow-tab label="Tab Three"></mellow-tab>
      <mellow-tab-panel>Panel One Content</mellow-tab-panel>
      <mellow-tab-panel>Panel Two Content</mellow-tab-panel>
      <mellow-tab-panel>Panel Three Content</mellow-tab-panel>
    </mellow-tabs>
  `
}

async function createTabs(selectedIndex = 0): Promise<MellowTabs> {
  const el = await fixture<MellowTabs>(tabsTemplate(selectedIndex))
  await el.updateComplete
  await el.updateComplete
  return el
}

describe('mellow-tabs', () => {
  it('renders tab buttons from slotted mellow-tab elements', async () => {
    const el = await createTabs()
    const buttons = el.shadowRoot!.querySelectorAll('.tab')
    expect(buttons.length).to.equal(3)
    expect(buttons[0].textContent?.trim()).to.equal('Tab One')
    expect(buttons[1].textContent?.trim()).to.equal('Tab Two')
    expect(buttons[2].textContent?.trim()).to.equal('Tab Three')
  })

  it('selects the first tab by default', async () => {
    const el = await createTabs()
    const buttons = el.shadowRoot!.querySelectorAll('.tab')
    expect(buttons[0].classList.contains('selected')).to.be.true
    expect(buttons[1].classList.contains('selected')).to.be.false
  })

  it('shows the first panel and hides others', async () => {
    const el = await createTabs()
    const panels = el.querySelectorAll('mellow-tab-panel')
    expect(panels[0].active).to.be.true
    expect(panels[1].active).to.be.false
    expect(panels[2].active).to.be.false
  })

  it('selects a tab on click', async () => {
    const el = await createTabs()
    const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.tab')
    buttons[1].click()
    await el.updateComplete

    expect(el.selected).to.equal(1)
    expect(buttons[1].classList.contains('selected')).to.be.true
    const panels = el.querySelectorAll('mellow-tab-panel')
    expect(panels[1].active).to.be.true
    expect(panels[0].active).to.be.false
  })

  it('fires mellow-tab-change event on tab click', async () => {
    const el = await createTabs()
    const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.tab')

    setTimeout(() => buttons[2].click())
    const event = await oneEvent(el, 'mellow-tab-change')

    expect(event.detail.index).to.equal(2)
  })

  it('navigates tabs with ArrowRight key', async () => {
    const el = await createTabs()
    const tablist = el.shadowRoot!.querySelector('.tablist')!

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await el.updateComplete

    expect(el.selected).to.equal(1)
  })

  it('navigates tabs with ArrowLeft key', async () => {
    const el = await createTabs(1)
    const tablist = el.shadowRoot!.querySelector('.tablist')!

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
    await el.updateComplete

    expect(el.selected).to.equal(0)
  })

  it('skips disabled tabs during arrow navigation', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs .selected=${0}>
        <mellow-tab label="Tab A"></mellow-tab>
        <mellow-tab label="Tab B" disabled></mellow-tab>
        <mellow-tab label="Tab C"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
        <mellow-tab-panel>Panel C</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    const tablist = el.shadowRoot!.querySelector('.tablist')!
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await el.updateComplete

    expect(el.selected).to.equal(2)
  })

  it('applies correct ARIA roles', async () => {
    const el = await createTabs()
    const tablist = el.shadowRoot!.querySelector('[role="tablist"]')
    expect(tablist).to.exist

    const tabs = el.shadowRoot!.querySelectorAll('[role="tab"]')
    expect(tabs.length).to.equal(3)

    const tabpanels = el.shadowRoot!.querySelectorAll('[role="tabpanel"]')
    expect(tabpanels.length).to.equal(3)
  })

  it('sets aria-selected correctly on tab buttons', async () => {
    const el = await createTabs()
    const tabs = el.shadowRoot!.querySelectorAll('[role="tab"]')
    expect(tabs[0].getAttribute('aria-selected')).to.equal('true')
    expect(tabs[1].getAttribute('aria-selected')).to.equal('false')
    expect(tabs[2].getAttribute('aria-selected')).to.equal('false')
  })

  it('supports preselected tab via selected property', async () => {
    const el = await createTabs(2)
    const buttons = el.shadowRoot!.querySelectorAll('.tab')
    expect(buttons[2].classList.contains('selected')).to.be.true

    const panels = el.querySelectorAll('mellow-tab-panel')
    expect(panels[2].active).to.be.true
    expect(panels[0].active).to.be.false
  })

  /* ---- Size variants ---- */

  it('reflects the size attribute on the host', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs size="md">
        <mellow-tab label="A"></mellow-tab>
        <mellow-tab label="B"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    expect(el.getAttribute('size')).to.equal('md')
  })

  it('defaults to lg size', async () => {
    const el = await createTabs()
    expect(el.size).to.equal('lg')
    expect(el.getAttribute('size')).to.equal('lg')
  })

  it('supports sm size', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs size="sm">
        <mellow-tab label="A"></mellow-tab>
        <mellow-tab label="B"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    expect(el.getAttribute('size')).to.equal('sm')
  })

  /* ---- Tab configurations ---- */

  it('renders icon-only tab with icon-only class', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs>
        <mellow-tab label="" configuration="icon-only"></mellow-tab>
        <mellow-tab label="Tab B"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    const buttons = el.shadowRoot!.querySelectorAll('.tab')
    expect(buttons[0].classList.contains('icon-only')).to.be.true
    expect(buttons[1].classList.contains('icon-only')).to.be.false
  })

  it('renders counter badge for label-counter configuration', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs>
        <mellow-tab label="Messages" configuration="label-counter" .counter=${42}></mellow-tab>
        <mellow-tab label="Other"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    const counter = el.shadowRoot!.querySelector('.tab-counter')
    expect(counter).to.exist
    expect(counter!.textContent?.trim()).to.equal('42')
  })

  it('does not render counter when counter value is undefined', async () => {
    const el = await fixture<MellowTabs>(html`
      <mellow-tabs>
        <mellow-tab label="Messages" configuration="label-counter"></mellow-tab>
        <mellow-tab label="Other"></mellow-tab>
        <mellow-tab-panel>Panel A</mellow-tab-panel>
        <mellow-tab-panel>Panel B</mellow-tab-panel>
      </mellow-tabs>
    `)
    await el.updateComplete
    await el.updateComplete

    const counter = el.shadowRoot!.querySelector('.tab-counter')
    expect(counter).to.not.exist
  })

  /* ---- Selected tab styling ---- */

  it('applies selected class with correct visual style', async () => {
    const el = await createTabs()
    const selectedTab = el.shadowRoot!.querySelector('.tab.selected')
    expect(selectedTab).to.exist
  })

  it('moves selected class when switching tabs', async () => {
    const el = await createTabs()
    const buttons = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.tab')

    expect(buttons[0].classList.contains('selected')).to.be.true
    expect(buttons[1].classList.contains('selected')).to.be.false

    buttons[1].click()
    await el.updateComplete

    expect(buttons[0].classList.contains('selected')).to.be.false
    expect(buttons[1].classList.contains('selected')).to.be.true
  })
})
