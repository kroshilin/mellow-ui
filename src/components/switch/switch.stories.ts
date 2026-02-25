import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './switch.js'

const meta: Meta = {
  title: 'Components/Switch',
  component: 'mellow-switch',
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['lg', 'md'],
    },
  },
  args: {
    checked: false,
    disabled: false,
    size: 'lg',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-switch
      ?checked=${args.checked}
      ?disabled=${args.disabled}
      size=${args.size}
    >
      Dark mode
    </mellow-switch>
  `,
}

export const Checked: Story = {
  args: { checked: true },
  render: (args) => html`
    <mellow-switch ?checked=${args.checked} size=${args.size}>Enabled</mellow-switch>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <mellow-switch size="lg">Large (44x24) — default</mellow-switch>
        <mellow-switch size="lg" checked>Large checked</mellow-switch>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <mellow-switch size="md">Medium (36x20)</mellow-switch>
        <mellow-switch size="md" checked>Medium checked</mellow-switch>
      </div>
    </div>
  `,
}

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
      <mellow-switch disabled>Disabled off</mellow-switch>
      <mellow-switch disabled checked>Disabled on</mellow-switch>
      <mellow-switch disabled size="md">Disabled off (md)</mellow-switch>
      <mellow-switch disabled checked size="md">Disabled on (md)</mellow-switch>
    </div>
  `,
}

export const SettingsExample: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 300px;">
      <mellow-switch checked>Email notifications</mellow-switch>
      <mellow-switch>Push notifications</mellow-switch>
      <mellow-switch checked>Auto-save drafts</mellow-switch>
      <mellow-switch>Dark mode</mellow-switch>
      <mellow-switch disabled>Beta features</mellow-switch>
    </div>
  `,
}
