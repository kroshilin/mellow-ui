import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './skeleton.js'

const meta: Meta = {
  title: 'Components/Skeleton',
  component: 'mellow-skeleton',
  argTypes: {
    variant: {
      control: 'select',
      options: ['text', 'circular', 'rectangular'],
    },
    width: { control: 'text' },
    height: { control: 'text' },
    lines: { control: 'number' },
  },
  args: {
    variant: 'text',
    width: '',
    height: '',
    lines: 1,
  },
}

export default meta

type Story = StoryObj

export const TextLine: Story = {
  render: () => html`
    <div style="width: 320px;">
      <mellow-skeleton></mellow-skeleton>
    </div>
  `,
}

export const TextMultipleLines: Story = {
  render: () => html`
    <div style="width: 320px;">
      <mellow-skeleton lines="4"></mellow-skeleton>
    </div>
  `,
}

export const Circular: Story = {
  render: () => html`
    <mellow-skeleton variant="circular" width="48px" height="48px"></mellow-skeleton>
  `,
}

export const Rectangular: Story = {
  render: () => html`
    <mellow-skeleton variant="rectangular" width="320px" height="180px"></mellow-skeleton>
  `,
}

export const CardSkeleton: Story = {
  render: () => html`
    <div style="width: 320px; padding: 16px; border: 1px solid #e0d6ca; border-radius: 12px; display: flex; flex-direction: column; gap: 12px;">
      <mellow-skeleton variant="rectangular" width="100%" height="180px"></mellow-skeleton>
      <div style="display: flex; align-items: center; gap: 12px;">
        <mellow-skeleton variant="circular" width="40px" height="40px"></mellow-skeleton>
        <div style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
          <mellow-skeleton width="60%"></mellow-skeleton>
          <mellow-skeleton width="40%"></mellow-skeleton>
        </div>
      </div>
      <mellow-skeleton lines="3"></mellow-skeleton>
    </div>
  `,
}
