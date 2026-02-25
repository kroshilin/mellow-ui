import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './stack.js'

const boxStyle = (color: string) =>
  `background: ${color}; padding: 16px; border-radius: 8px; color: #fff; font-family: var(--mellow-typography-font-family-body, system-ui); text-align: center;`

const meta: Meta = {
  title: 'Components/Stack',
  component: 'mellow-stack',
  argTypes: {
    direction: {
      control: 'select',
      options: ['column', 'row'],
    },
    gap: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around'],
    },
    wrap: { control: 'boolean' },
  },
  args: {
    direction: 'column',
    gap: 'md',
    align: 'stretch',
    justify: 'start',
    wrap: false,
  },
}

export default meta

type Story = StoryObj

export const Vertical: Story = {
  render: () => html`
    <mellow-stack direction="column" gap="md">
      <div style=${boxStyle('#FF6F23')}>Item 1</div>
      <div style=${boxStyle('#232222')}>Item 2</div>
      <div style=${boxStyle('#f04706')}>Item 3</div>
    </mellow-stack>
  `,
}

export const Horizontal: Story = {
  render: () => html`
    <mellow-stack direction="row" gap="md">
      <div style=${boxStyle('#FF6F23')}>Item 1</div>
      <div style=${boxStyle('#232222')}>Item 2</div>
      <div style=${boxStyle('#f04706')}>Item 3</div>
    </mellow-stack>
  `,
}

export const GapSizes: Story = {
  render: () => html`
    <mellow-stack direction="column" gap="xl">
      <div>
        <strong style="font-family: system-ui;">Gap: none (0)</strong>
        <mellow-stack direction="row" gap="none">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">Gap: xs (4px)</strong>
        <mellow-stack direction="row" gap="xs">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">Gap: sm (8px)</strong>
        <mellow-stack direction="row" gap="sm">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">Gap: md (12px)</strong>
        <mellow-stack direction="row" gap="md">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">Gap: lg (20px)</strong>
        <mellow-stack direction="row" gap="lg">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">Gap: xl (24px)</strong>
        <mellow-stack direction="row" gap="xl">
          <div style=${boxStyle('#FF6F23')}>A</div>
          <div style=${boxStyle('#232222')}>B</div>
          <div style=${boxStyle('#f04706')}>C</div>
        </mellow-stack>
      </div>
    </mellow-stack>
  `,
}

export const Alignment: Story = {
  render: () => html`
    <mellow-stack direction="column" gap="lg">
      <div>
        <strong style="font-family: system-ui;">align: start</strong>
        <mellow-stack direction="row" gap="sm" align="start" style="height: 100px; background: #faf6f2; border-radius: 8px;">
          <div style=${boxStyle('#FF6F23')}>Short</div>
          <div style=${boxStyle('#232222')}>Taller<br>Item</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">align: center</strong>
        <mellow-stack direction="row" gap="sm" align="center" style="height: 100px; background: #faf6f2; border-radius: 8px;">
          <div style=${boxStyle('#FF6F23')}>Short</div>
          <div style=${boxStyle('#232222')}>Taller<br>Item</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">align: end</strong>
        <mellow-stack direction="row" gap="sm" align="end" style="height: 100px; background: #faf6f2; border-radius: 8px;">
          <div style=${boxStyle('#FF6F23')}>Short</div>
          <div style=${boxStyle('#232222')}>Taller<br>Item</div>
        </mellow-stack>
      </div>
      <div>
        <strong style="font-family: system-ui;">justify: between</strong>
        <mellow-stack direction="row" gap="sm" justify="between" style="background: #faf6f2; border-radius: 8px;">
          <div style=${boxStyle('#FF6F23')}>Left</div>
          <div style=${boxStyle('#232222')}>Right</div>
        </mellow-stack>
      </div>
    </mellow-stack>
  `,
}

export const Wrap: Story = {
  render: () => html`
    <mellow-stack direction="row" gap="sm" wrap style="width: 300px; background: #faf6f2; padding: 8px; border-radius: 8px;">
      <div style=${boxStyle('#FF6F23')}>Item 1</div>
      <div style=${boxStyle('#232222')}>Item 2</div>
      <div style=${boxStyle('#f04706')}>Item 3</div>
      <div style=${boxStyle('#c73307')}>Item 4</div>
      <div style=${boxStyle('#FF6F23')}>Item 5</div>
      <div style=${boxStyle('#232222')}>Item 6</div>
    </mellow-stack>
  `,
}
