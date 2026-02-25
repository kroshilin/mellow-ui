import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './divider.js'

const meta: Meta = {
  title: 'Components/Divider',
  component: 'mellow-divider',
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    spacing: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
  args: {
    orientation: 'horizontal',
    spacing: 'none',
  },
}

export default meta

type Story = StoryObj

export const Horizontal: Story = {
  render: (args) => html`
    <div style="width: 300px;">
      <mellow-divider orientation=${args.orientation} spacing=${args.spacing}></mellow-divider>
    </div>
  `,
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => html`
    <div style="display: flex; height: 100px;">
      <mellow-divider orientation=${args.orientation} spacing=${args.spacing}></mellow-divider>
    </div>
  `,
}

export const Spacing: Story = {
  render: () => html`
    <div style="width: 300px;">
      <p>No spacing</p>
      <mellow-divider></mellow-divider>
      <p>Small spacing (8px)</p>
      <mellow-divider spacing="sm"></mellow-divider>
      <p>Medium spacing (16px)</p>
      <mellow-divider spacing="md"></mellow-divider>
      <p>Large spacing (24px)</p>
      <mellow-divider spacing="lg"></mellow-divider>
      <p>End</p>
    </div>
  `,
}

export const InContent: Story = {
  render: () => html`
    <div style="width: 400px; font-family: system-ui, sans-serif;">
      <h3 style="margin: 0 0 8px;">Section One</h3>
      <p style="margin: 0;">Some content in the first section.</p>
      <mellow-divider spacing="md"></mellow-divider>
      <h3 style="margin: 0 0 8px;">Section Two</h3>
      <p style="margin: 0;">Some content in the second section.</p>
      <mellow-divider spacing="md"></mellow-divider>
      <div style="display: flex; align-items: center; height: 40px; gap: 0;">
        <span>Left</span>
        <mellow-divider orientation="vertical" spacing="sm"></mellow-divider>
        <span>Right</span>
      </div>
    </div>
  `,
}
