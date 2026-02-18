import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './button.js'

const meta: Meta = {
  title: 'Components/Button',
  component: 'mellow-button',
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'brand', 'link'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
  },
}

export default meta

type Story = StoryObj

export const Primary: Story = {
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Button
    </mellow-button>
  `,
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Secondary
    </mellow-button>
  `,
}

export const Brand: Story = {
  args: { variant: 'brand' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Brand
    </mellow-button>
  `,
}

export const Link: Story = {
  args: { variant: 'link' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Link
    </mellow-button>
  `,
}

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button variant="primary">Primary</mellow-button>
      <mellow-button variant="secondary">Secondary</mellow-button>
      <mellow-button variant="brand">Brand</mellow-button>
      <mellow-button variant="link">Link</mellow-button>
    </div>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button size="sm">Small</mellow-button>
      <mellow-button size="md">Medium</mellow-button>
      <mellow-button size="lg">Large</mellow-button>
    </div>
  `,
}

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button variant="primary" disabled>Primary</mellow-button>
      <mellow-button variant="secondary" disabled>Secondary</mellow-button>
      <mellow-button variant="brand" disabled>Brand</mellow-button>
      <mellow-button variant="link" disabled>Link</mellow-button>
    </div>
  `,
}

export const Loading: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button variant="primary" loading>Primary</mellow-button>
      <mellow-button variant="secondary" loading>Secondary</mellow-button>
      <mellow-button variant="brand" loading>Brand</mellow-button>
      <mellow-button variant="link" loading>Link</mellow-button>
    </div>
  `,
}

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button>
        <svg slot="icon-start" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Icon + Label
      </mellow-button>
      <mellow-button>
        Label + Icon
        <svg slot="icon-end" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </mellow-button>
      <mellow-button icon-only aria-label="Add">
        <svg slot="icon-start" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </mellow-button>
    </div>
  `,
}
