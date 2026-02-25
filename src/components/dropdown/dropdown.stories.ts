import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './dropdown.js'
import './dropdown-item.js'
import '../button/button.js'

const meta: Meta = {
  title: 'Components/Dropdown',
  component: 'mellow-dropdown',
  argTypes: {
    placement: {
      control: 'select',
      options: ['bottom-start', 'bottom-end', 'top-start', 'top-end'],
    },
    size: {
      control: 'select',
      options: ['xl', 'xs'],
    },
    searchable: { control: 'boolean' },
  },
  args: {
    placement: 'bottom-start',
    size: 'xl',
    searchable: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-dropdown placement=${args.placement} ?searchable=${args.searchable}>
      <mellow-button slot="trigger" variant="secondary">Options</mellow-button>
      <mellow-dropdown-item>Edit</mellow-dropdown-item>
      <mellow-dropdown-item>Duplicate</mellow-dropdown-item>
      <mellow-dropdown-item>Archive</mellow-dropdown-item>
      <mellow-dropdown-item>Delete</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const WithSearch: Story = {
  render: () => html`
    <mellow-dropdown searchable>
      <mellow-button slot="trigger" variant="secondary">Select item</mellow-button>
      <mellow-dropdown-item>Apple</mellow-dropdown-item>
      <mellow-dropdown-item>Banana</mellow-dropdown-item>
      <mellow-dropdown-item>Cherry</mellow-dropdown-item>
      <mellow-dropdown-item>Dragonfruit</mellow-dropdown-item>
      <mellow-dropdown-item>Elderberry</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const WithSearchAndButton: Story = {
  render: () => html`
    <mellow-dropdown searchable>
      <mellow-button slot="trigger" variant="secondary">Choose</mellow-button>
      <mellow-button slot="action" variant="secondary" size="xs" style="width: 100%">
        + Button
      </mellow-button>
      <mellow-dropdown-item>Item</mellow-dropdown-item>
      <mellow-dropdown-item>Item</mellow-dropdown-item>
      <mellow-dropdown-item>Item</mellow-dropdown-item>
      <mellow-dropdown-item>Item</mellow-dropdown-item>
      <mellow-dropdown-item>Item</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const ItemStates: Story = {
  render: () => html`
    <mellow-dropdown open>
      <mellow-button slot="trigger" variant="secondary">States</mellow-button>
      <mellow-dropdown-item .highlighted=${true}>Hovered</mellow-dropdown-item>
      <mellow-dropdown-item>Enabled</mellow-dropdown-item>
      <mellow-dropdown-item selected>Selected</mellow-dropdown-item>
      <mellow-dropdown-item disabled>Disabled</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const SizeXS: Story = {
  render: () => html`
    <mellow-dropdown size="xs">
      <mellow-button slot="trigger" variant="secondary" size="xs">List</mellow-button>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
      <mellow-dropdown-item size="xs">List item</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const WithDisabledItem: Story = {
  render: () => html`
    <mellow-dropdown>
      <mellow-button slot="trigger" variant="secondary">Actions</mellow-button>
      <mellow-dropdown-item>Cut</mellow-dropdown-item>
      <mellow-dropdown-item>Copy</mellow-dropdown-item>
      <mellow-dropdown-item>Paste</mellow-dropdown-item>
      <mellow-dropdown-item disabled>Delete (no permission)</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const Placements: Story = {
  render: () => html`
    <div style="display: flex; gap: 2rem; padding: 120px 40px;">
      <mellow-dropdown placement="bottom-start">
        <mellow-button slot="trigger" variant="secondary">Bottom Start</mellow-button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
        <mellow-dropdown-item>Item 2</mellow-dropdown-item>
      </mellow-dropdown>

      <mellow-dropdown placement="bottom-end">
        <mellow-button slot="trigger" variant="secondary">Bottom End</mellow-button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
        <mellow-dropdown-item>Item 2</mellow-dropdown-item>
      </mellow-dropdown>

      <mellow-dropdown placement="top-start">
        <mellow-button slot="trigger" variant="secondary">Top Start</mellow-button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
        <mellow-dropdown-item>Item 2</mellow-dropdown-item>
      </mellow-dropdown>

      <mellow-dropdown placement="top-end">
        <mellow-button slot="trigger" variant="secondary">Top End</mellow-button>
        <mellow-dropdown-item>Item 1</mellow-dropdown-item>
        <mellow-dropdown-item>Item 2</mellow-dropdown-item>
      </mellow-dropdown>
    </div>
  `,
}

export const ActionsMenu: Story = {
  render: () => html`
    <mellow-dropdown>
      <mellow-button slot="trigger" variant="primary">
        File
        <svg slot="icon-end" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </mellow-button>
      <mellow-dropdown-item>New File</mellow-dropdown-item>
      <mellow-dropdown-item>Open...</mellow-dropdown-item>
      <mellow-dropdown-item>Save</mellow-dropdown-item>
      <mellow-dropdown-item>Save As...</mellow-dropdown-item>
      <mellow-dropdown-item disabled>Revert</mellow-dropdown-item>
    </mellow-dropdown>
  `,
}

export const WithPrefixAndSuffix: Story = {
  render: () => html`
    <mellow-dropdown>
      <mellow-button slot="trigger" variant="secondary">Country</mellow-button>
      <mellow-dropdown-item>
        <span slot="prefix" style="font-size: 16px;">🇺🇸</span>
        United States
        <span slot="suffix" style="color: #8a8686; font-size: 13px;">+1</span>
      </mellow-dropdown-item>
      <mellow-dropdown-item>
        <span slot="prefix" style="font-size: 16px;">🇬🇧</span>
        United Kingdom
        <span slot="suffix" style="color: #8a8686; font-size: 13px;">+44</span>
      </mellow-dropdown-item>
      <mellow-dropdown-item>
        <span slot="prefix" style="font-size: 16px;">🇩🇪</span>
        Germany
        <span slot="suffix" style="color: #8a8686; font-size: 13px;">+49</span>
      </mellow-dropdown-item>
    </mellow-dropdown>
  `,
}
