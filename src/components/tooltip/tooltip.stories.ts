import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './tooltip.js'

const meta: Meta = {
  title: 'Components/Tooltip',
  component: 'mellow-tooltip',
  argTypes: {
    content: { control: 'text' },
    subtitle: { control: 'text' },
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    delay: { control: 'number' },
  },
  args: {
    content: 'Tooltip on top',
    subtitle: '',
    placement: 'top',
    delay: 200,
  },
}

export default meta

type Story = StoryObj

export const Top: Story = {
  render: (args) => html`
    <div style="padding: 80px; display: flex; justify-content: center;">
      <mellow-tooltip
        content=${args.content}
        placement=${args.placement}
        subtitle=${args.subtitle || ''}
        .delay=${args.delay}
      >
        <button>Hover me (top)</button>
      </mellow-tooltip>
    </div>
  `,
}

export const Bottom: Story = {
  args: { content: 'Tooltip on bottom', placement: 'bottom' },
  render: (args) => html`
    <div style="padding: 80px; display: flex; justify-content: center;">
      <mellow-tooltip
        content=${args.content}
        placement=${args.placement}
        subtitle=${args.subtitle || ''}
        .delay=${args.delay}
      >
        <button>Hover me (bottom)</button>
      </mellow-tooltip>
    </div>
  `,
}

export const Left: Story = {
  args: { content: 'Tooltip on left', placement: 'left' },
  render: (args) => html`
    <div style="padding: 80px; display: flex; justify-content: center;">
      <mellow-tooltip
        content=${args.content}
        placement=${args.placement}
        subtitle=${args.subtitle || ''}
        .delay=${args.delay}
      >
        <button>Hover me (left)</button>
      </mellow-tooltip>
    </div>
  `,
}

export const Right: Story = {
  args: { content: 'Tooltip on right', placement: 'right' },
  render: (args) => html`
    <div style="padding: 80px; display: flex; justify-content: center;">
      <mellow-tooltip
        content=${args.content}
        placement=${args.placement}
        subtitle=${args.subtitle || ''}
        .delay=${args.delay}
      >
        <button>Hover me (right)</button>
      </mellow-tooltip>
    </div>
  `,
}

export const WithSubtitle: Story = {
  args: {
    content: 'Navigational',
    subtitle: 'The users wants to find a specific page or site.',
    placement: 'top',
  },
  render: (args) => html`
    <div style="padding: 100px; display: flex; justify-content: center;">
      <mellow-tooltip
        content=${args.content}
        placement=${args.placement}
        subtitle=${args.subtitle}
        .delay=${args.delay}
      >
        <button>Hover me (with subtitle)</button>
      </mellow-tooltip>
    </div>
  `,
}

export const AllPlacements: Story = {
  render: () => html`
    <div style="padding: 100px; display: flex; gap: 64px; justify-content: center; align-items: center;">
      <mellow-tooltip content="Tooltip on top" placement="top">
        <button>Top</button>
      </mellow-tooltip>
      <mellow-tooltip content="Tooltip on bottom" placement="bottom">
        <button>Bottom</button>
      </mellow-tooltip>
      <mellow-tooltip content="Tooltip on left" placement="left">
        <button>Left</button>
      </mellow-tooltip>
      <mellow-tooltip content="Tooltip on right" placement="right">
        <button>Right</button>
      </mellow-tooltip>
    </div>
  `,
}

export const AllPlacementsWithSubtitle: Story = {
  render: () => html`
    <div style="padding: 120px; display: flex; gap: 80px; justify-content: center; align-items: center;">
      <mellow-tooltip content="Navigational" subtitle="The users wants to find a specific page or site." placement="top">
        <button>Top</button>
      </mellow-tooltip>
      <mellow-tooltip content="Navigational" subtitle="The users wants to find a specific page or site." placement="bottom">
        <button>Bottom</button>
      </mellow-tooltip>
      <mellow-tooltip content="Navigational" subtitle="The users wants to find a specific page or site." placement="left">
        <button>Left</button>
      </mellow-tooltip>
      <mellow-tooltip content="Navigational" subtitle="The users wants to find a specific page or site." placement="right">
        <button>Right</button>
      </mellow-tooltip>
    </div>
  `,
}

export const WithDelay: Story = {
  render: () => html`
    <div style="padding: 80px; display: flex; gap: 32px; justify-content: center;">
      <mellow-tooltip content="No delay" .delay=${0}>
        <button>0ms delay</button>
      </mellow-tooltip>
      <mellow-tooltip content="Default delay" .delay=${200}>
        <button>200ms delay</button>
      </mellow-tooltip>
      <mellow-tooltip content="Slow delay" .delay=${800}>
        <button>800ms delay</button>
      </mellow-tooltip>
    </div>
  `,
}
