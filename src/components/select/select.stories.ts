import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './select.js'
import './option.js'

const meta: Meta = {
  title: 'Components/Select',
  component: 'mellow-select',
  argTypes: {
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    searchable: { control: 'boolean' },
  },
  args: {
    disabled: false,
    label: '',
    placeholder: 'Choose...',
    error: '',
    searchable: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-select
      label=${args.label}
      placeholder=${args.placeholder}
      error=${args.error}
      ?disabled=${args.disabled}
      ?searchable=${args.searchable}
    >
      <mellow-option value="apple">Apple</mellow-option>
      <mellow-option value="banana">Banana</mellow-option>
      <mellow-option value="cherry">Cherry</mellow-option>
    </mellow-select>
  `,
}

export const WithLabel: Story = {
  args: { label: 'Fruit', placeholder: 'Select a fruit...' },
  render: (args) => html`
    <mellow-select label=${args.label} placeholder=${args.placeholder}>
      <mellow-option value="apple">Apple</mellow-option>
      <mellow-option value="banana">Banana</mellow-option>
      <mellow-option value="cherry">Cherry</mellow-option>
    </mellow-select>
  `,
}

export const WithSelection: Story = {
  render: () => html`
    <mellow-select label="Country" value="us">
      <mellow-option value="us">United States</mellow-option>
      <mellow-option value="uk">United Kingdom</mellow-option>
      <mellow-option value="de">Germany</mellow-option>
      <mellow-option value="fr">France</mellow-option>
    </mellow-select>
  `,
}

export const WithSearch: Story = {
  render: () => html`
    <mellow-select label="Country" placeholder="Search country" searchable>
      <mellow-option value="ua">Ukraine</mellow-option>
      <mellow-option value="uk">United Kingdom</mellow-option>
      <mellow-option value="us">United States</mellow-option>
      <mellow-option value="uy">Uruguay</mellow-option>
      <mellow-option value="uz">Uzbekistan</mellow-option>
      <mellow-option value="ve">Venezuela</mellow-option>
    </mellow-select>
  `,
}

export const WithError: Story = {
  render: () => html`
    <mellow-select label="Priority" error="Please select a priority">
      <mellow-option value="low">Low</mellow-option>
      <mellow-option value="medium">Medium</mellow-option>
      <mellow-option value="high">High</mellow-option>
    </mellow-select>
  `,
}

export const DisabledOptions: Story = {
  render: () => html`
    <mellow-select label="Plan" placeholder="Choose a plan...">
      <mellow-option value="free">Free</mellow-option>
      <mellow-option value="pro">Pro</mellow-option>
      <mellow-option value="enterprise" disabled>Enterprise (coming soon)</mellow-option>
    </mellow-select>
  `,
}

export const Disabled: Story = {
  render: () => html`
    <mellow-select label="Disabled select" value="us" disabled>
      <mellow-option value="us">United States</mellow-option>
      <mellow-option value="uk">United Kingdom</mellow-option>
    </mellow-select>
  `,
}

export const ManyOptions: Story = {
  render: () => html`
    <mellow-select label="Timezone" placeholder="Select timezone..." searchable>
      <mellow-option value="utc-12">UTC-12:00</mellow-option>
      <mellow-option value="utc-11">UTC-11:00</mellow-option>
      <mellow-option value="utc-10">UTC-10:00</mellow-option>
      <mellow-option value="utc-9">UTC-09:00</mellow-option>
      <mellow-option value="utc-8">UTC-08:00 (PST)</mellow-option>
      <mellow-option value="utc-7">UTC-07:00 (MST)</mellow-option>
      <mellow-option value="utc-6">UTC-06:00 (CST)</mellow-option>
      <mellow-option value="utc-5">UTC-05:00 (EST)</mellow-option>
      <mellow-option value="utc-4">UTC-04:00</mellow-option>
      <mellow-option value="utc-3">UTC-03:00</mellow-option>
      <mellow-option value="utc0">UTC+00:00 (GMT)</mellow-option>
      <mellow-option value="utc1">UTC+01:00 (CET)</mellow-option>
      <mellow-option value="utc3">UTC+03:00 (MSK)</mellow-option>
      <mellow-option value="utc8">UTC+08:00 (CST)</mellow-option>
      <mellow-option value="utc9">UTC+09:00 (JST)</mellow-option>
    </mellow-select>
  `,
}

export const SelectedAndHoveredStates: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px;">
      <mellow-select label="With selected" value="banana">
        <mellow-option value="apple">Apple</mellow-option>
        <mellow-option value="banana">Banana</mellow-option>
        <mellow-option value="cherry">Cherry</mellow-option>
      </mellow-select>
      <mellow-select label="Without selection" placeholder="Hover to see states">
        <mellow-option value="apple">Apple</mellow-option>
        <mellow-option value="banana">Banana</mellow-option>
        <mellow-option value="cherry">Cherry</mellow-option>
      </mellow-select>
    </div>
  `,
}
