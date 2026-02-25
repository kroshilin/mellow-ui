import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './datepicker.js'

const meta: Meta = {
  title: 'Components/Datepicker',
  component: 'mellow-datepicker',
  argTypes: {
    mode: {
      control: 'select',
      options: ['single', 'range'],
    },
    presets: { control: 'boolean' },
    disabled: { control: 'boolean' },
    'week-start': {
      control: 'select',
      options: [0, 1],
    },
    locale: { control: 'text' },
    value: { control: 'text' },
    'min-date': { control: 'text' },
    'max-date': { control: 'text' },
  },
  args: {
    mode: 'single',
    presets: false,
    disabled: false,
    'week-start': 1,
    locale: 'en-US',
    value: '',
    'min-date': '',
    'max-date': '',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-datepicker
      mode=${args.mode}
      ?presets=${args.presets}
      ?disabled=${args.disabled}
      week-start=${args['week-start']}
      locale=${args.locale}
      value=${args.value}
      min-date=${args['min-date']}
      max-date=${args['max-date']}
    ></mellow-datepicker>
  `,
}

export const WithValue: Story = {
  args: { value: '2025-03-15' },
  render: (args) => html`
    <mellow-datepicker
      value=${args.value}
    ></mellow-datepicker>
  `,
}

export const Range: Story = {
  args: { mode: 'range' },
  render: (args) => html`
    <mellow-datepicker
      mode=${args.mode}
    ></mellow-datepicker>
  `,
}

export const RangeWithValue: Story = {
  args: { mode: 'range', value: '2025-03-10/2025-03-20' },
  render: (args) => html`
    <mellow-datepicker
      mode=${args.mode}
      value=${args.value}
    ></mellow-datepicker>
  `,
}

export const WithPresets: Story = {
  args: { mode: 'range', presets: true },
  render: (args) => html`
    <mellow-datepicker
      mode=${args.mode}
      ?presets=${args.presets}
    ></mellow-datepicker>
  `,
}

export const MinMax: Story = {
  args: { value: '2025-03-15', 'min-date': '2025-03-05', 'max-date': '2025-03-25' },
  render: (args) => html`
    <mellow-datepicker
      value=${args.value}
      min-date=${args['min-date']}
      max-date=${args['max-date']}
    ></mellow-datepicker>
  `,
}

export const Disabled: Story = {
  args: { disabled: true, value: '2025-03-15' },
  render: (args) => html`
    <mellow-datepicker
      value=${args.value}
      ?disabled=${args.disabled}
    ></mellow-datepicker>
  `,
}

export const SundayStart: Story = {
  args: { 'week-start': 0, value: '2025-03-15' },
  render: (args) => html`
    <mellow-datepicker
      value=${args.value}
      week-start=${args['week-start']}
    ></mellow-datepicker>
  `,
}
