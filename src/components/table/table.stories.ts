import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './table.js'
import type { MellowTable, TableColumn } from './table.js'

const sampleColumns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
]

const sampleData = [
  { name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active' },
  { name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor', status: 'Inactive' },
  { name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active' },
  { name: 'Eve Davis', email: 'eve@example.com', role: 'User', status: 'Pending' },
]

const meta: Meta = {
  title: 'Components/Table',
  component: 'mellow-table',
  argTypes: {
    striped: { control: 'boolean' },
    hoverable: { control: 'boolean' },
    bordered: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['m', 'l'],
    },
  },
  args: {
    striped: false,
    hoverable: false,
    bordered: false,
    size: 'm',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    if (args.striped) table.striped = true
    if (args.hoverable) table.hoverable = true
    if (args.bordered) table.bordered = true
    if (args.size) table.size = args.size
    return html`${table}`
  },
}

export const Striped: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.striped = true
    return html`${table}`
  },
}

export const Hoverable: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.hoverable = true
    return html`${table}`
  },
}

export const Bordered: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.bordered = true
    return html`${table}`
  },
}

export const SizeL: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.size = 'l'
    return html`${table}`
  },
}

export const Sortable: Story = {
  render: () => {
    const sortableColumns: TableColumn[] = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Role' },
      { key: 'status', label: 'Status', sortable: true },
    ]
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sortableColumns
    table.data = sampleData
    return html`${table}`
  },
}

export const SelectedRows: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.selectedRows = new Set([0, 2])
    return html`${table}`
  },
}

export const WithColumnAlignment: Story = {
  render: () => {
    const alignedColumns: TableColumn[] = [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'amount', label: 'Amount', align: 'right' },
      { key: 'status', label: 'Status', align: 'center' },
    ]
    const dataWithAmounts = [
      { name: 'Alice Johnson', email: 'alice@example.com', amount: '$1,200.00', status: 'Active' },
      { name: 'Bob Smith', email: 'bob@example.com', amount: '$850.50', status: 'Active' },
      { name: 'Charlie Brown', email: 'charlie@example.com', amount: '$2,340.00', status: 'Inactive' },
    ]
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = alignedColumns
    table.data = dataWithAmounts
    return html`${table}`
  },
}

export const Empty: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = []
    return html`${table}`
  },
}

export const CustomEmptyText: Story = {
  render: () => html`
    <mellow-table empty-text="No records found. Try adjusting your filters."></mellow-table>
    <script>
      const table = document.querySelector('mellow-table');
      table.columns = ${JSON.stringify(sampleColumns)};
      table.data = [];
    </script>
  `,
}

export const WithFooter: Story = {
  render: () => {
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sampleColumns
    table.data = sampleData
    table.showFooter = true
    table.totalRows = 155
    table.pageSize = 50
    table.currentPage = 1
    return html`${table}`
  },
}

export const FullFeatured: Story = {
  render: () => {
    const sortableColumns: TableColumn[] = [
      { key: 'name', label: 'Name', width: '200px', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Role', width: '120px' },
      { key: 'status', label: 'Status', width: '100px', sortable: true },
    ]
    const table = document.createElement('mellow-table') as MellowTable
    table.columns = sortableColumns
    table.data = sampleData
    table.striped = true
    table.hoverable = true
    table.bordered = true
    table.showFooter = true
    table.totalRows = 155
    table.pageSize = 50
    table.currentPage = 1
    return html`${table}`
  },
}
