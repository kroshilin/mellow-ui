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
      options: ['xs', 'md', 'xl'],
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
      Button
    </mellow-button>
  `,
}

export const Brand: Story = {
  args: { variant: 'brand' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Button
    </mellow-button>
  `,
}

export const Link: Story = {
  args: { variant: 'link' },
  render: (args) => html`
    <mellow-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled} ?loading=${args.loading}>
      Button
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
      <mellow-button size="xs">XS 32</mellow-button>
      <mellow-button size="md">M 42</mellow-button>
      <mellow-button size="xl">XL 52</mellow-button>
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

export const IconSizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-button size="xs">
        <svg slot="icon-start" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        XS Icon
      </mellow-button>
      <mellow-button size="md">
        <svg slot="icon-start" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        M Icon
      </mellow-button>
      <mellow-button size="xl">
        <svg slot="icon-start" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        XL Icon
      </mellow-button>
    </div>
  `,
}
