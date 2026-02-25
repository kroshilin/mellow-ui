import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './alert.js'

const meta: Meta = {
  title: 'Components/Alert',
  component: 'mellow-alert',
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'accent', 'danger', 'warning', 'success'],
    },
    dismissible: { control: 'boolean' },
  },
  args: {
    variant: 'info',
    dismissible: true,
  },
}

export default meta

type Story = StoryObj

export const Info: Story = {
  render: (args) => html`
    <mellow-alert variant=${args.variant} ?dismissible=${args.dismissible}>
      Info alert! Change a few things up and try submitting again
      <span slot="subtitle">Info alert! Change a few things up and try submitting again</span>
    </mellow-alert>
  `,
}

export const Accent: Story = {
  args: { variant: 'accent' },
  render: (args) => html`
    <mellow-alert variant=${args.variant} ?dismissible=${args.dismissible}>
      Info alert! Change a few things up and try submitting again
      <span slot="subtitle">Info alert! Change a few things up and try submitting again</span>
    </mellow-alert>
  `,
}

export const Danger: Story = {
  args: { variant: 'danger' },
  render: (args) => html`
    <mellow-alert variant=${args.variant} ?dismissible=${args.dismissible}>
      Danger alert! Change a few things up and try submitting again
      <span slot="subtitle">Danger alert! Change a few things up and try submitting again</span>
    </mellow-alert>
  `,
}

export const Warning: Story = {
  args: { variant: 'warning' },
  render: (args) => html`
    <mellow-alert variant=${args.variant} ?dismissible=${args.dismissible}>
      Warning alert! Change a few things up and try submitting again
      <span slot="subtitle">Warning alert! Change a few things up and try submitting again</span>
    </mellow-alert>
  `,
}

export const Success: Story = {
  args: { variant: 'success' },
  render: (args) => html`
    <mellow-alert variant=${args.variant} ?dismissible=${args.dismissible}>
      Success alert! Change a few things up and try submitting again
      <span slot="subtitle">Success alert! Change a few things up and try submitting again</span>
    </mellow-alert>
  `,
}

export const WithoutSubtitle: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 600px;">
      <mellow-alert variant="info" dismissible>Info alert! Change a few things up and try submitting again</mellow-alert>
      <mellow-alert variant="accent" dismissible>Info alert! Change a few things up and try submitting again</mellow-alert>
      <mellow-alert variant="danger" dismissible>Danger alert! Change a few things up and try submitting again</mellow-alert>
      <mellow-alert variant="warning" dismissible>Warning alert! Change a few things up and try submitting again</mellow-alert>
      <mellow-alert variant="success" dismissible>Success alert! Change a few things up and try submitting again</mellow-alert>
    </div>
  `,
}

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 600px;">
      <mellow-alert variant="info" dismissible>
        Info alert! Change a few things up and try submitting again
        <span slot="subtitle">Info alert! Change a few things up and try submitting again</span>
      </mellow-alert>
      <mellow-alert variant="accent" dismissible>
        Info alert! Change a few things up and try submitting again
        <span slot="subtitle">Info alert! Change a few things up and try submitting again</span>
      </mellow-alert>
      <mellow-alert variant="danger" dismissible>
        Danger alert! Change a few things up and try submitting again
        <span slot="subtitle">Danger alert! Change a few things up and try submitting again</span>
      </mellow-alert>
      <mellow-alert variant="warning" dismissible>
        Warning alert! Change a few things up and try submitting again
        <span slot="subtitle">Warning alert! Change a few things up and try submitting again</span>
      </mellow-alert>
      <mellow-alert variant="success" dismissible>
        Success alert! Change a few things up and try submitting again
        <span slot="subtitle">Success alert! Change a few things up and try submitting again</span>
      </mellow-alert>
    </div>
  `,
}
