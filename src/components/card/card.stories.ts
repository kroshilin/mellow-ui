import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './card.js'

const meta: Meta = {
  title: 'Components/Card',
  component: 'mellow-card',
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'filled'],
    },
    size: {
      control: 'select',
      options: ['compact', 'large'],
    },
    heading: { control: 'text' },
    subtitle: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'elevated',
    size: 'compact',
    heading: 'Header',
    subtitle: 'Subtitle',
    disabled: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-card
      variant=${args.variant}
      size=${args.size}
      heading=${args.heading}
      subtitle=${args.subtitle}
      ?disabled=${args.disabled}
    >
      <span slot="icon">+</span>
      <span slot="actions">
        <mellow-badge>Status</mellow-badge>
      </span>
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Value</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Value</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Value</span>
        </div>
      </div>
    </mellow-card>
  `,
}

export const Compact: Story = {
  args: { size: 'compact', heading: 'Header', subtitle: 'Subtitle' },
  render: (args) => html`
    <mellow-card
      variant=${args.variant}
      size=${args.size}
      heading=${args.heading}
      subtitle=${args.subtitle}
    >
      <span slot="icon">+</span>
      <span slot="actions">
        <mellow-badge>Status</mellow-badge>
      </span>
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Label</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Label</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #8a8686;">Label</span>
          <span>Label</span>
        </div>
      </div>
    </mellow-card>
  `,
}

export const Large: Story = {
  args: { size: 'large', heading: 'Header', subtitle: 'Subtitle' },
  render: (args) => html`
    <mellow-card
      variant=${args.variant}
      size=${args.size}
      heading=${args.heading}
      subtitle=${args.subtitle}
    >
      <span slot="icon">+</span>
      <span slot="actions">
        <mellow-badge>Status</mellow-badge>
      </span>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #f5eddf;">
          <span style="color: #8a8686; font-size: 14px; font-weight: 500;">Label</span>
          <span>Text</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #f5eddf;">
          <span style="color: #8a8686; font-size: 14px; font-weight: 500;">Label</span>
          <span>Text</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #f5eddf;">
          <span style="color: #8a8686; font-size: 14px; font-weight: 500;">Label</span>
          <span>Text</span>
        </div>
      </div>
    </mellow-card>
  `,
}

export const Elevated: Story = {
  args: { variant: 'elevated' },
  render: (args) => html`
    <mellow-card variant=${args.variant} heading="Elevated Card" subtitle="Default style">
      <span slot="icon">+</span>
      Card content with elevated style (white background, no shadow per Figma).
    </mellow-card>
  `,
}

export const Outlined: Story = {
  args: { variant: 'outlined' },
  render: (args) => html`
    <mellow-card variant=${args.variant} heading="Outlined Card" subtitle="Border style">
      <span slot="icon">+</span>
      Card content with an outlined border.
    </mellow-card>
  `,
}

export const Filled: Story = {
  args: { variant: 'filled' },
  render: (args) => html`
    <mellow-card variant=${args.variant} heading="Filled Card" subtitle="Background style">
      <span slot="icon">+</span>
      Card content with a filled background.
    </mellow-card>
  `,
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => html`
    <mellow-card
      heading="Disabled Card"
      subtitle="Non-interactive state"
      ?disabled=${args.disabled}
    >
      <span slot="icon">+</span>
      This card is in a disabled state with a tertiary background.
    </mellow-card>
  `,
}

export const BodyOnly: Story = {
  render: () => html`
    <mellow-card>
      <p style="margin: 0;">This card has no header, just body content.</p>
    </mellow-card>
  `,
}

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px; max-width: 600px;">
      <mellow-card variant="elevated" heading="Enabled Compact" subtitle="Subtitle" size="compact">
        <span slot="icon">+</span>
        <span slot="actions"><mellow-badge>Status</mellow-badge></span>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #8a8686;">Label</span><span>Label</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #8a8686;">Label</span><span>Label</span>
          </div>
        </div>
      </mellow-card>
      <mellow-card variant="elevated" heading="Disabled Compact" subtitle="Subtitle" size="compact" disabled>
        <span slot="icon">+</span>
        <span slot="actions"><mellow-badge>Status</mellow-badge></span>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #8a8686;">Label</span><span>Label</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #8a8686;">Label</span><span>Label</span>
          </div>
        </div>
      </mellow-card>
      <mellow-card variant="elevated" heading="Enabled Large" subtitle="Subtitle" size="large">
        <span slot="icon">+</span>
        <span slot="actions"><mellow-badge>Status</mellow-badge></span>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #f5eddf;">
            <span style="color: #8a8686; font-size: 14px; font-weight: 500;">Label</span>
            <span>Text</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #f5eddf;">
            <span style="color: #8a8686; font-size: 14px; font-weight: 500;">Label</span>
            <span>Text</span>
          </div>
        </div>
      </mellow-card>
    </div>
  `,
}
