import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './checkbox.js'

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'mellow-checkbox',
  argTypes: {
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['lg', 'md', 'sm'],
    },
  },
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'lg',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-checkbox
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      size=${args.size}
    >Accept terms and conditions</mellow-checkbox>
  `,
}

export const Checked: Story = {
  args: { checked: true },
  render: (args) => html`
    <mellow-checkbox ?checked=${args.checked} size=${args.size}>I agree</mellow-checkbox>
  `,
}

export const Indeterminate: Story = {
  args: { indeterminate: true },
  render: (args) => html`
    <mellow-checkbox ?indeterminate=${args.indeterminate} size=${args.size}>Select all</mellow-checkbox>
  `,
}

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
      <mellow-checkbox disabled>Unchecked disabled</mellow-checkbox>
      <mellow-checkbox disabled checked>Checked disabled</mellow-checkbox>
      <mellow-checkbox disabled indeterminate>Indeterminate disabled</mellow-checkbox>
    </div>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <mellow-checkbox size="lg">Large (24px) — default</mellow-checkbox>
        <mellow-checkbox size="lg" checked>Large checked</mellow-checkbox>
        <mellow-checkbox size="lg" indeterminate>Large indeterminate</mellow-checkbox>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <mellow-checkbox size="md">Medium (20px)</mellow-checkbox>
        <mellow-checkbox size="md" checked>Medium checked</mellow-checkbox>
        <mellow-checkbox size="md" indeterminate>Medium indeterminate</mellow-checkbox>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <mellow-checkbox size="sm">Small (16px)</mellow-checkbox>
        <mellow-checkbox size="sm" checked>Small checked</mellow-checkbox>
        <mellow-checkbox size="sm" indeterminate>Small indeterminate</mellow-checkbox>
      </div>
    </div>
  `,
}

export const Group: Story = {
  render: () => html`
    <fieldset style="border: none; padding: 0; margin: 0;">
      <legend style="font-weight: 500; margin-bottom: 0.75rem; font-family: 'Suisse Int\\'l', system-ui, sans-serif;">Notification preferences</legend>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <mellow-checkbox checked>Email notifications</mellow-checkbox>
        <mellow-checkbox>Push notifications</mellow-checkbox>
        <mellow-checkbox checked>SMS notifications</mellow-checkbox>
        <mellow-checkbox>In-app notifications</mellow-checkbox>
      </div>
    </fieldset>
  `,
}

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
      <mellow-checkbox>Unchecked</mellow-checkbox>
      <mellow-checkbox checked>Checked</mellow-checkbox>
      <mellow-checkbox indeterminate>Indeterminate</mellow-checkbox>
      <mellow-checkbox disabled>Disabled unchecked</mellow-checkbox>
      <mellow-checkbox disabled checked>Disabled checked</mellow-checkbox>
      <mellow-checkbox disabled indeterminate>Disabled indeterminate</mellow-checkbox>
    </div>
  `,
}
