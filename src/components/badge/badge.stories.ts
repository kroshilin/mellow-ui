import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './badge.js'

const meta: Meta = {
  title: 'Components/Badge',
  component: 'mellow-badge',
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'accent', 'success', 'warning', 'error', 'archive'],
    },
    size: {
      control: 'select',
      options: ['s', 'm'],
    },
  },
  args: {
    variant: 'default',
    size: 's',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-badge variant=${args.variant} size=${args.size}>
      Status
    </mellow-badge>
  `,
}

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-badge variant="default">Default</mellow-badge>
        <mellow-badge variant="secondary">Secondary</mellow-badge>
        <mellow-badge variant="accent">Accent</mellow-badge>
        <mellow-badge variant="success">Success</mellow-badge>
        <mellow-badge variant="warning">Warning</mellow-badge>
        <mellow-badge variant="error">Error</mellow-badge>
        <mellow-badge variant="archive">Archive</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-badge variant="default" size="m">Default</mellow-badge>
        <mellow-badge variant="secondary" size="m">Secondary</mellow-badge>
        <mellow-badge variant="accent" size="m">Accent</mellow-badge>
        <mellow-badge variant="success" size="m">Success</mellow-badge>
        <mellow-badge variant="warning" size="m">Warning</mellow-badge>
        <mellow-badge variant="error" size="m">Error</mellow-badge>
        <mellow-badge variant="archive" size="m">Archive</mellow-badge>
      </div>
    </div>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 0.5rem;">
      <mellow-badge size="s">Small (S 26)</mellow-badge>
      <mellow-badge size="m">Medium (M 32)</mellow-badge>
    </div>
  `,
}

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-badge variant="success" size="s">
          <svg slot="icon-start" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <path d="M4 8l3 3 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Success
        </mellow-badge>
        <mellow-badge variant="warning" size="s">
          <svg slot="icon-start" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
            <path d="M8 5v3M8 10.5v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Warning
        </mellow-badge>
        <mellow-badge variant="error" size="s">
          <svg slot="icon-start" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <path d="M8 3l5.196 9H2.804L8 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M8 7v2M8 11v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Error
        </mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-badge variant="success" size="m">
          <svg slot="icon-start" viewBox="0 0 20 20" fill="none" width="20" height="20">
            <path d="M5 10l4 4 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Success
        </mellow-badge>
        <mellow-badge variant="warning" size="m">
          <svg slot="icon-start" viewBox="0 0 20 20" fill="none" width="20" height="20">
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 6.5v4M10 13v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Warning
        </mellow-badge>
        <mellow-badge variant="error" size="m">
          <svg slot="icon-start" viewBox="0 0 20 20" fill="none" width="20" height="20">
            <path d="M10 3.5l6.928 12H3.072L10 3.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M10 9v2.5M10 14v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Error
        </mellow-badge>
      </div>
    </div>
  `,
}

export const InContext: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; font-family: system-ui, sans-serif;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>Status</span>
        <mellow-badge variant="default">Active</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>Deployment</span>
        <mellow-badge variant="success">Live</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>API Latency</span>
        <mellow-badge variant="warning">High</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>Build</span>
        <mellow-badge variant="error">Failed</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>Feature</span>
        <mellow-badge variant="accent">New</mellow-badge>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span>Ticket</span>
        <mellow-badge variant="archive">Closed</mellow-badge>
      </div>
    </div>
  `,
}
