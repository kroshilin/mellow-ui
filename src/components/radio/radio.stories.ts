import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './radio.js'
import './radio-group.js'

const meta: Meta = {
  title: 'Components/Radio',
  component: 'mellow-radio-group',
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: {
    disabled: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-radio-group name="fruit" ?disabled=${args.disabled}>
      <mellow-radio value="apple">Apple</mellow-radio>
      <mellow-radio value="banana">Banana</mellow-radio>
      <mellow-radio value="cherry">Cherry</mellow-radio>
    </mellow-radio-group>
  `,
}

export const WithSelection: Story = {
  render: () => html`
    <mellow-radio-group name="size" value="md">
      <mellow-radio value="sm">Small</mellow-radio>
      <mellow-radio value="md">Medium</mellow-radio>
      <mellow-radio value="lg">Large</mellow-radio>
    </mellow-radio-group>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 3rem;">
      <div>
        <p style="font-family: 'Suisse Int\\'l', system-ui; margin-bottom: 0.5rem; font-weight: 500;">Large (24px)</p>
        <mellow-radio-group name="size-lg" value="a">
          <mellow-radio value="a" size="lg">Option A</mellow-radio>
          <mellow-radio value="b" size="lg">Option B</mellow-radio>
        </mellow-radio-group>
      </div>
      <div>
        <p style="font-family: 'Suisse Int\\'l', system-ui; margin-bottom: 0.5rem; font-weight: 500;">Medium (20px)</p>
        <mellow-radio-group name="size-md" value="a">
          <mellow-radio value="a" size="md">Option A</mellow-radio>
          <mellow-radio value="b" size="md">Option B</mellow-radio>
        </mellow-radio-group>
      </div>
      <div>
        <p style="font-family: 'Suisse Int\\'l', system-ui; margin-bottom: 0.5rem; font-weight: 500;">Small (16px)</p>
        <mellow-radio-group name="size-sm" value="a">
          <mellow-radio value="a" size="sm">Option A</mellow-radio>
          <mellow-radio value="b" size="sm">Option B</mellow-radio>
        </mellow-radio-group>
      </div>
    </div>
  `,
}

export const DisabledOption: Story = {
  render: () => html`
    <mellow-radio-group name="plan" value="basic">
      <mellow-radio value="basic">Basic</mellow-radio>
      <mellow-radio value="pro" disabled>Pro (unavailable)</mellow-radio>
      <mellow-radio value="enterprise">Enterprise</mellow-radio>
    </mellow-radio-group>
  `,
}

export const DisabledGroup: Story = {
  render: () => html`
    <mellow-radio-group name="locked" value="a" disabled>
      <mellow-radio value="a">Option A</mellow-radio>
      <mellow-radio value="b">Option B</mellow-radio>
      <mellow-radio value="c">Option C</mellow-radio>
    </mellow-radio-group>
  `,
}

export const Horizontal: Story = {
  render: () => html`
    <mellow-radio-group name="color" style="flex-direction: row; gap: 1rem;">
      <mellow-radio value="red">Red</mellow-radio>
      <mellow-radio value="green">Green</mellow-radio>
      <mellow-radio value="blue">Blue</mellow-radio>
    </mellow-radio-group>
  `,
}
