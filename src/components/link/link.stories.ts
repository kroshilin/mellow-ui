import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './link.js'

const meta: Meta = {
  title: 'Components/Link',
  component: 'mellow-link',
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'subtle'],
    },
    href: { control: 'text' },
    target: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'default',
    href: 'https://example.com',
    target: '',
    disabled: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-link
      href=${args.href}
      variant=${args.variant}
      target=${args.target}
      ?disabled=${args.disabled}
    >
      Default Link
    </mellow-link>
  `,
}

export const Subtle: Story = {
  args: { variant: 'subtle' },
  render: (args) => html`
    <mellow-link
      href=${args.href}
      variant=${args.variant}
      target=${args.target}
      ?disabled=${args.disabled}
    >
      Subtle Link
    </mellow-link>
  `,
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => html`
    <mellow-link
      href=${args.href}
      variant=${args.variant}
      target=${args.target}
      ?disabled=${args.disabled}
    >
      Disabled Link
    </mellow-link>
  `,
}

export const External: Story = {
  args: { target: '_blank' },
  render: (args) => html`
    <mellow-link
      href=${args.href}
      variant=${args.variant}
      target=${args.target}
      ?disabled=${args.disabled}
    >
      External Link
    </mellow-link>
  `,
}

export const InText: Story = {
  render: () => html`
    <p style="font-family: system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #232222;">
      This is a paragraph with an inline
      <mellow-link href="https://example.com">default link</mellow-link>
      and a
      <mellow-link href="https://example.com" variant="subtle">subtle link</mellow-link>
      as well as an
      <mellow-link href="https://example.com" target="_blank">external link</mellow-link>
      embedded within running text.
    </p>
  `,
}
