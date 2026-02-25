import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './spinner.js'

const meta: Meta = {
  title: 'Components/Spinner',
  component: 'mellow-spinner',
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    label: { control: 'text' },
  },
  args: {
    size: 'md',
    label: 'Loading',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-spinner size=${args.size} label=${args.label}></mellow-spinner>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-spinner size="sm"></mellow-spinner>
      <mellow-spinner size="md"></mellow-spinner>
      <mellow-spinner size="lg"></mellow-spinner>
    </div>
  `,
}

export const CustomLabel: Story = {
  args: { label: 'Saving data' },
  render: (args) => html`
    <mellow-spinner size=${args.size} label=${args.label}></mellow-spinner>
  `,
}

export const InButton: Story = {
  render: () => html`
    <button
      disabled
      style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border: none; border-radius: 8px; background: #232222; color: #fff; font-size: 16px; cursor: not-allowed; opacity: 0.8;"
    >
      <mellow-spinner size="sm" label="Submitting"></mellow-spinner>
      Submitting…
    </button>
  `,
}
