import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './popover.js'

const meta: Meta = {
  title: 'Components/Popover',
  component: 'mellow-popover',
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    trigger: {
      control: 'select',
      options: ['click', 'hover'],
    },
  },
  args: {
    placement: 'bottom',
    trigger: 'click',
  },
}

export default meta

type Story = StoryObj

export const ClickTrigger: Story = {
  render: (args) => html`
    <div style="padding: 100px; display: flex; justify-content: center;">
      <mellow-popover placement=${args.placement} trigger=${args.trigger}>
        <button slot="trigger">Click me</button>
        <span>Popover content goes here</span>
      </mellow-popover>
    </div>
  `,
}

export const HoverTrigger: Story = {
  args: { trigger: 'hover' },
  render: (args) => html`
    <div style="padding: 100px; display: flex; justify-content: center;">
      <mellow-popover placement=${args.placement} trigger=${args.trigger}>
        <button slot="trigger">Hover me</button>
        <span>Tooltip-like popover</span>
      </mellow-popover>
    </div>
  `,
}

export const Placements: Story = {
  render: () => html`
    <div style="padding: 100px; display: flex; gap: 4rem; justify-content: center; align-items: center;">
      <mellow-popover placement="top" open>
        <button slot="trigger">Top</button>
        <span>Top placement</span>
      </mellow-popover>
      <mellow-popover placement="bottom" open>
        <button slot="trigger">Bottom</button>
        <span>Bottom placement</span>
      </mellow-popover>
      <mellow-popover placement="left" open>
        <button slot="trigger">Left</button>
        <span>Left placement</span>
      </mellow-popover>
      <mellow-popover placement="right" open>
        <button slot="trigger">Right</button>
        <span>Right placement</span>
      </mellow-popover>
    </div>
  `,
}

export const WithContent: Story = {
  render: () => html`
    <div style="padding: 100px; display: flex; justify-content: center;">
      <mellow-popover placement="bottom">
        <button slot="trigger">User menu</button>
        <div style="display: flex; flex-direction: column; gap: 8px; min-width: 160px;">
          <a href="#" style="text-decoration: none; color: #232222;">Profile</a>
          <a href="#" style="text-decoration: none; color: #232222;">Settings</a>
          <hr style="border: none; border-top: 1px solid #f5eddf; margin: 0;" />
          <a href="#" style="text-decoration: none; color: #e53e3e;">Sign out</a>
        </div>
      </mellow-popover>
    </div>
  `,
}
