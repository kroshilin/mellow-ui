import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './tabs.js'
import './tab.js'
import './tab-panel.js'

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'mellow-tabs',
  argTypes: {
    selected: { control: 'number' },
    size: {
      control: 'select',
      options: ['lg', 'md', 'sm'],
    },
  },
  args: {
    selected: 0,
    size: 'lg',
  },
}

export default meta

type Story = StoryObj

/* ---- Default (large / label-only) ---- */

export const Default: Story = {
  render: (args) => html`
    <mellow-tabs .selected=${args.selected} size=${args.size}>
      <mellow-tab label="Overview"></mellow-tab>
      <mellow-tab label="Features"></mellow-tab>
      <mellow-tab label="Pricing"></mellow-tab>
      <mellow-tab label="Reviews"></mellow-tab>
      <mellow-tab label="Support"></mellow-tab>
      <mellow-tab-panel>Overview panel content goes here.</mellow-tab-panel>
      <mellow-tab-panel>Features panel content goes here.</mellow-tab-panel>
      <mellow-tab-panel>Pricing panel content goes here.</mellow-tab-panel>
      <mellow-tab-panel>Reviews panel content goes here.</mellow-tab-panel>
      <mellow-tab-panel>Support panel content goes here.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

/* ---- Sizes ---- */

export const SizeLarge: Story = {
  name: 'Size: Large (B1 52)',
  render: () => html`
    <mellow-tabs size="lg">
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab-panel>Large tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Large tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Large tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Large tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Large tab panel content.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

export const SizeMedium: Story = {
  name: 'Size: Medium (B2 42)',
  render: () => html`
    <mellow-tabs size="md">
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab-panel>Medium tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Medium tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Medium tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Medium tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Medium tab panel content.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

export const SizeSmall: Story = {
  name: 'Size: Small (B3 32)',
  render: () => html`
    <mellow-tabs size="sm">
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab label="Tab name"></mellow-tab>
      <mellow-tab-panel>Small tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Small tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Small tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Small tab panel content.</mellow-tab-panel>
      <mellow-tab-panel>Small tab panel content.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

/* ---- All three sizes side by side ---- */

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px;">
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; color: #767676;">Large (B1 52)</p>
        <mellow-tabs size="lg">
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
        </mellow-tabs>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; color: #767676;">Medium (B2 42)</p>
        <mellow-tabs size="md">
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
        </mellow-tabs>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; color: #767676;">Small (B3 32)</p>
        <mellow-tabs size="sm">
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab label="Tab name"></mellow-tab>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
          <mellow-tab-panel>Content</mellow-tab-panel>
        </mellow-tabs>
      </div>
    </div>
  `,
}

/* ---- With Counter ---- */

export const WithCounter: Story = {
  name: 'Label + Counter',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px;">
      <mellow-tabs size="lg">
        <mellow-tab label="Messages" configuration="label-counter" .counter=${99}></mellow-tab>
        <mellow-tab label="Notifications" configuration="label-counter" .counter=${5}></mellow-tab>
        <mellow-tab label="Alerts" configuration="label-counter" .counter=${12}></mellow-tab>
        <mellow-tab-panel>Messages panel.</mellow-tab-panel>
        <mellow-tab-panel>Notifications panel.</mellow-tab-panel>
        <mellow-tab-panel>Alerts panel.</mellow-tab-panel>
      </mellow-tabs>
      <mellow-tabs size="md">
        <mellow-tab label="Messages" configuration="label-counter" .counter=${99}></mellow-tab>
        <mellow-tab label="Notifications" configuration="label-counter" .counter=${5}></mellow-tab>
        <mellow-tab label="Alerts" configuration="label-counter" .counter=${12}></mellow-tab>
        <mellow-tab-panel>Messages panel.</mellow-tab-panel>
        <mellow-tab-panel>Notifications panel.</mellow-tab-panel>
        <mellow-tab-panel>Alerts panel.</mellow-tab-panel>
      </mellow-tabs>
      <mellow-tabs size="sm">
        <mellow-tab label="Messages" configuration="label-counter" .counter=${99}></mellow-tab>
        <mellow-tab label="Notifications" configuration="label-counter" .counter=${5}></mellow-tab>
        <mellow-tab label="Alerts" configuration="label-counter" .counter=${12}></mellow-tab>
        <mellow-tab-panel>Messages panel.</mellow-tab-panel>
        <mellow-tab-panel>Notifications panel.</mellow-tab-panel>
        <mellow-tab-panel>Alerts panel.</mellow-tab-panel>
      </mellow-tabs>
    </div>
  `,
}

/* ---- With Icon (label + icon, icon + label) ---- */

export const WithIcon: Story = {
  name: 'Label + Icon / Icon + Label',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px;">
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; color: #767676;">Label + Icon (large)</p>
        <mellow-tabs size="lg">
          <mellow-tab label="Info" configuration="label-icon">
            <svg slot="icon-0" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </mellow-tab>
          <mellow-tab label="Settings" configuration="label-icon">
            <svg slot="icon-1" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>
          </mellow-tab>
          <mellow-tab label="Help" configuration="label-icon">
            <svg slot="icon-2" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M9 9a3 3 0 015.12 1.47c0 1.47-2.12 2.03-2.12 2.03M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </mellow-tab>
          <mellow-tab-panel>Info panel.</mellow-tab-panel>
          <mellow-tab-panel>Settings panel.</mellow-tab-panel>
          <mellow-tab-panel>Help panel.</mellow-tab-panel>
        </mellow-tabs>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; color: #767676;">Icon + Label (large)</p>
        <mellow-tabs size="lg">
          <mellow-tab label="Info" configuration="icon-label">
            <svg slot="icon-0" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </mellow-tab>
          <mellow-tab label="Settings" configuration="icon-label">
            <svg slot="icon-1" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>
          </mellow-tab>
          <mellow-tab label="Help" configuration="icon-label">
            <svg slot="icon-2" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M9 9a3 3 0 015.12 1.47c0 1.47-2.12 2.03-2.12 2.03M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </mellow-tab>
          <mellow-tab-panel>Info panel.</mellow-tab-panel>
          <mellow-tab-panel>Settings panel.</mellow-tab-panel>
          <mellow-tab-panel>Help panel.</mellow-tab-panel>
        </mellow-tabs>
      </div>
    </div>
  `,
}

/* ---- Icon Only ---- */

export const IconOnly: Story = {
  name: 'Icon Only',
  render: () => html`
    <mellow-tabs size="lg">
      <mellow-tab label="" configuration="icon-only">
        <svg slot="icon-0" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </mellow-tab>
      <mellow-tab label="" configuration="icon-only">
        <svg slot="icon-1" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>
      </mellow-tab>
      <mellow-tab label="" configuration="icon-only">
        <svg slot="icon-2" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M9 9a3 3 0 015.12 1.47c0 1.47-2.12 2.03-2.12 2.03M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </mellow-tab>
      <mellow-tab-panel>Panel A</mellow-tab-panel>
      <mellow-tab-panel>Panel B</mellow-tab-panel>
      <mellow-tab-panel>Panel C</mellow-tab-panel>
    </mellow-tabs>
  `,
}

/* ---- With Disabled ---- */

export const WithDisabled: Story = {
  render: () => html`
    <mellow-tabs>
      <mellow-tab label="Active"></mellow-tab>
      <mellow-tab label="Disabled" disabled></mellow-tab>
      <mellow-tab label="Also Active"></mellow-tab>
      <mellow-tab-panel>First panel content.</mellow-tab-panel>
      <mellow-tab-panel>Disabled tab panel (not reachable).</mellow-tab-panel>
      <mellow-tab-panel>Third panel content.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

/* ---- Preselected ---- */

export const PreSelected: Story = {
  render: () => html`
    <mellow-tabs .selected=${2}>
      <mellow-tab label="First"></mellow-tab>
      <mellow-tab label="Second"></mellow-tab>
      <mellow-tab label="Third (Pre-selected)"></mellow-tab>
      <mellow-tab-panel>First panel.</mellow-tab-panel>
      <mellow-tab-panel>Second panel.</mellow-tab-panel>
      <mellow-tab-panel>Third panel is pre-selected.</mellow-tab-panel>
    </mellow-tabs>
  `,
}

/* ---- Many Tabs ---- */

export const ManyTabs: Story = {
  render: () => html`
    <mellow-tabs>
      <mellow-tab label="Home"></mellow-tab>
      <mellow-tab label="Profile"></mellow-tab>
      <mellow-tab label="Settings"></mellow-tab>
      <mellow-tab label="Billing"></mellow-tab>
      <mellow-tab label="Notifications"></mellow-tab>
      <mellow-tab label="Integrations"></mellow-tab>
      <mellow-tab-panel>Home content.</mellow-tab-panel>
      <mellow-tab-panel>Profile content.</mellow-tab-panel>
      <mellow-tab-panel>Settings content.</mellow-tab-panel>
      <mellow-tab-panel>Billing content.</mellow-tab-panel>
      <mellow-tab-panel>Notifications content.</mellow-tab-panel>
      <mellow-tab-panel>Integrations content.</mellow-tab-panel>
    </mellow-tabs>
  `,
}
