import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './date-range-select.js'
import type { MellowDateRangeSelect, DateRangeChip } from './date-range-select.js'
import { formatISO, stripTime, startOfMonth, endOfMonth, addMonths } from '../datepicker/datepicker-utils.js'

const defaultChips: DateRangeChip[] = [
  {
    label: 'Last 7 days',
    getValue: () => {
      const today = stripTime(new Date())
      const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6)
      return { start: formatISO(start), end: formatISO(today) }
    },
  },
  {
    label: 'Last 30 days',
    getValue: () => {
      const today = stripTime(new Date())
      const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 29)
      return { start: formatISO(start), end: formatISO(today) }
    },
  },
  {
    label: 'This month',
    getValue: () => {
      const today = stripTime(new Date())
      return { start: formatISO(startOfMonth(today)), end: formatISO(endOfMonth(today)) }
    },
  },
  {
    label: 'Last month',
    getValue: () => {
      const today = stripTime(new Date())
      const prev = addMonths(today, -1)
      return { start: formatISO(startOfMonth(prev)), end: formatISO(endOfMonth(prev)) }
    },
  },
]

const meta: Meta = {
  title: 'Components/DateRangeSelect',
  component: 'mellow-date-range-select',
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helper: { control: 'text' },
    errorMessage: { control: 'text' },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Date range',
    placeholder: 'Select date range',
    helper: '',
    errorMessage: '',
    error: false,
    disabled: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-date-range-select
      label=${args.label}
      placeholder=${args.placeholder}
      helper=${args.helper}
      error-message=${args.errorMessage}
      ?error=${args.error}
      ?disabled=${args.disabled}
    ></mellow-date-range-select>
  `,
}

export const WithChips: Story = {
  render: (args) => {
    const el = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    el.label = args.label ?? 'Date range'
    el.placeholder = args.placeholder ?? 'Select date range'
    el.chips = defaultChips
    return el
  },
}

export const Filled: Story = {
  render: () => {
    const el = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    el.label = 'Date range'
    el.value = '2026-01-15/2026-02-15'
    el.chips = defaultChips
    return el
  },
}

export const WithHelper: Story = {
  render: (args) => {
    const el = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    el.label = 'Date range'
    el.placeholder = args.placeholder ?? 'Select date range'
    el.helper = 'Choose the reporting period'
    el.chips = defaultChips
    return el
  },
}

export const ErrorState: Story = {
  render: () => {
    const el = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    el.label = 'Date range'
    el.error = true
    el.errorMessage = 'Please select a valid date range'
    el.chips = defaultChips
    return el
  },
}

export const Disabled: Story = {
  render: () => {
    const el = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    el.label = 'Date range'
    el.value = '2026-01-01/2026-01-31'
    el.disabled = true
    el.chips = defaultChips
    return el
  },
}

export const NoChips: Story = {
  render: () => html`
    <mellow-date-range-select
      label="Date range"
      placeholder="Select date range"
      helper="No quick-select chips"
    ></mellow-date-range-select>
  `,
}

export const AllStates: Story = {
  render: () => {
    const container = document.createElement('div')
    container.style.display = 'flex'
    container.style.flexDirection = 'column'
    container.style.gap = '32px'
    container.style.maxWidth = '360px'

    const empty = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    empty.label = 'Empty'
    empty.placeholder = 'Select date range'
    empty.chips = defaultChips

    const filled = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    filled.label = 'Filled'
    filled.value = '2026-01-15/2026-02-15'
    filled.chips = defaultChips

    const errorEl = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    errorEl.label = 'Error'
    errorEl.error = true
    errorEl.errorMessage = 'Please select a date range'
    errorEl.chips = defaultChips

    const disabledEl = document.createElement('mellow-date-range-select') as MellowDateRangeSelect
    disabledEl.label = 'Disabled'
    disabledEl.value = '2026-01-01/2026-01-31'
    disabledEl.disabled = true
    disabledEl.chips = defaultChips

    container.append(empty, filled, errorEl, disabledEl)
    return container
  },
}
