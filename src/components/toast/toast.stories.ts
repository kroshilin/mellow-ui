import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './toast.js'

const meta: Meta = {
  title: 'Components/Toast',
  component: 'mellow-toast',
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'accent', 'danger', 'warning', 'success'],
    },
    message: { control: 'text' },
    duration: { control: 'number' },
  },
  args: {
    variant: 'info',
    message: 'Info alert! Change a few things up and try submitting again',
    duration: 0,
  },
}

export default meta

type Story = StoryObj

export const Info: Story = {
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const Accent: Story = {
  args: {
    variant: 'accent',
    message: 'Accent alert! Change a few things up and try submitting again',
  },
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const Danger: Story = {
  args: {
    variant: 'danger',
    message: 'Danger alert! Change a few things up and try submitting again',
  },
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    message: 'Warning alert! Change a few things up and try submitting again',
  },
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const Success: Story = {
  args: {
    variant: 'success',
    message: 'Success alert! Change a few things up and try submitting again',
  },
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const Persistent: Story = {
  args: {
    variant: 'info',
    message: 'This toast will not auto-dismiss.',
    duration: 0,
  },
  render: (args) => html`
    <mellow-toast
      variant=${args.variant}
      message=${args.message}
      .duration=${args.duration}
    ></mellow-toast>
  `,
}

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <mellow-toast variant="info" message="Info alert! Change a few things up and try submitting again" .duration=${0}></mellow-toast>
      <mellow-toast variant="accent" message="Accent alert! Change a few things up and try submitting again" .duration=${0}></mellow-toast>
      <mellow-toast variant="danger" message="Danger alert! Change a few things up and try submitting again" .duration=${0}></mellow-toast>
      <mellow-toast variant="warning" message="Warning alert! Change a few things up and try submitting again" .duration=${0}></mellow-toast>
      <mellow-toast variant="success" message="Success alert! Change a few things up and try submitting again" .duration=${0}></mellow-toast>
    </div>
  `,
}
