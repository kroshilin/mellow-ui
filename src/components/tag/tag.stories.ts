import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './tag.js'

const meta: Meta = {
  title: 'Components/Tag',
  component: 'mellow-tag',
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
    removable: { control: 'boolean' },
  },
  args: {
    size: 'sm',
    selected: false,
    disabled: false,
    removable: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-tag
      size=${args.size}
      ?selected=${args.selected}
      ?disabled=${args.disabled}
      ?removable=${args.removable}
    >
      Chips
    </mellow-tag>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 0.5rem;">
      <mellow-tag size="sm">Small (B3 32)</mellow-tag>
      <mellow-tag size="md">Medium (B2 42)</mellow-tag>
    </div>
  `,
}

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <h4 style="margin: 0; font-family: system-ui;">Size SM (B3 32)</h4>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag>Default</mellow-tag>
        <mellow-tag selected>Selected</mellow-tag>
        <mellow-tag disabled>Disabled</mellow-tag>
        <mellow-tag selected disabled>Selected Disabled</mellow-tag>
      </div>
      <h4 style="margin: 0; font-family: system-ui;">Size MD (B2 42)</h4>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag size="md">Default</mellow-tag>
        <mellow-tag size="md" selected>Selected</mellow-tag>
        <mellow-tag size="md" disabled>Disabled</mellow-tag>
        <mellow-tag size="md" selected disabled>Selected Disabled</mellow-tag>
      </div>
    </div>
  `,
}

export const Removable: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag removable>Chips</mellow-tag>
        <mellow-tag removable selected>Selected</mellow-tag>
        <mellow-tag removable disabled>Disabled</mellow-tag>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag size="md" removable>Chips</mellow-tag>
        <mellow-tag size="md" removable selected>Selected</mellow-tag>
        <mellow-tag size="md" removable disabled>Disabled</mellow-tag>
      </div>
    </div>
  `,
}

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag removable>
          <svg slot="icon-start" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
            <path d="M8 5.5v3.5M8 11v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Chips
        </mellow-tag>
        <mellow-tag selected removable>
          <svg slot="icon-start" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
            <path d="M8 5.5v3.5M8 11v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Chips
        </mellow-tag>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag size="md" removable>
          <svg slot="icon-start" viewBox="0 0 20 20" fill="none" width="20" height="20">
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 6.5v4.5M10 14v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Chips
        </mellow-tag>
        <mellow-tag size="md" selected removable>
          <svg slot="icon-start" viewBox="0 0 20 20" fill="none" width="20" height="20">
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 6.5v4.5M10 14v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Chips
        </mellow-tag>
      </div>
    </div>
  `,
}

export const WithCounter: Story = {
  render: () => html`
    <style>
      .counter {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
        font-weight: 500;
        min-width: 18px;
        padding: 2px 4px;
        border-radius: 6px;
        font-size: 12px;
        line-height: 14px;
      }
      .counter--primary {
        background-color: rgba(193, 148, 118, 0.32);
        color: #232222;
      }
      .counter--brand {
        background-color: #ff6f23;
        color: #ffffff;
      }
      .counter--md {
        min-width: 22px;
        padding: 2px 6px;
        border-radius: 8px;
        font-size: 14px;
        line-height: 18px;
      }
    </style>
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag removable>
          Chips
          <span slot="counter" class="counter counter--primary">99+</span>
        </mellow-tag>
        <mellow-tag selected removable>
          Chips
          <span slot="counter" class="counter counter--brand">99+</span>
        </mellow-tag>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <mellow-tag size="md" removable>
          Chips
          <span slot="counter" class="counter counter--primary counter--md">99+</span>
        </mellow-tag>
        <mellow-tag size="md" selected removable>
          Chips
          <span slot="counter" class="counter counter--brand counter--md">99+</span>
        </mellow-tag>
      </div>
    </div>
  `,
}

export const TagGroup: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem;">
      <mellow-tag removable>TypeScript</mellow-tag>
      <mellow-tag removable selected>Lit</mellow-tag>
      <mellow-tag removable>Web Components</mellow-tag>
      <mellow-tag removable>Design System</mellow-tag>
      <mellow-tag removable disabled>Deprecated</mellow-tag>
    </div>
  `,
}
