import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './breadcrumb.js'
import './breadcrumb-item.js'

const meta: Meta = {
  title: 'Components/Breadcrumb',
  component: 'mellow-breadcrumb',
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => html`
    <mellow-breadcrumb>
      <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
      <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
    </mellow-breadcrumb>
  `,
}

export const WithCurrent: Story = {
  render: () => html`
    <mellow-breadcrumb>
      <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
      <mellow-breadcrumb-item current>Products</mellow-breadcrumb-item>
    </mellow-breadcrumb>
  `,
}

export const ThreeItems: Story = {
  render: () => html`
    <mellow-breadcrumb>
      <mellow-breadcrumb-item href="/">Home</mellow-breadcrumb-item>
      <mellow-breadcrumb-item href="/products">Products</mellow-breadcrumb-item>
      <mellow-breadcrumb-item current>Widget</mellow-breadcrumb-item>
    </mellow-breadcrumb>
  `,
}
