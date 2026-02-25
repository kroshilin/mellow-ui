import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './grid.js'

const boxStyle = (color: string) =>
  `background: ${color}; padding: 16px; border-radius: 8px; color: #fff; font-weight: 600; text-align: center; font-family: var(--mellow-typography-font-family-body, system-ui);`

const meta: Meta = {
  title: 'Components/Grid',
  component: 'mellow-grid',
  argTypes: {
    columns: { control: 'text' },
    gap: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
  },
  args: {
    columns: 2,
    gap: 'md',
    align: 'stretch',
  },
}

export default meta

type Story = StoryObj

export const TwoColumns: Story = {
  render: () => html`
    <mellow-grid .columns=${2}>
      <div style=${boxStyle('#FF6F23')}>Column 1</div>
      <div style=${boxStyle('#232222')}>Column 2</div>
      <div style=${boxStyle('#c73307')}>Column 3</div>
      <div style=${boxStyle('#f04706')}>Column 4</div>
    </mellow-grid>
  `,
}

export const ThreeColumns: Story = {
  render: () => html`
    <mellow-grid .columns=${3}>
      <div style=${boxStyle('#FF6F23')}>1</div>
      <div style=${boxStyle('#232222')}>2</div>
      <div style=${boxStyle('#c73307')}>3</div>
      <div style=${boxStyle('#f04706')}>4</div>
      <div style=${boxStyle('#d3b69e')}>5</div>
      <div style=${boxStyle('#e4d3c4')}>6</div>
    </mellow-grid>
  `,
}

export const CustomTemplate: Story = {
  render: () => html`
    <mellow-grid .columns=${'1fr 2fr 1fr'}>
      <div style=${boxStyle('#FF6F23')}>Sidebar</div>
      <div style=${boxStyle('#232222')}>Main Content</div>
      <div style=${boxStyle('#c73307')}>Aside</div>
    </mellow-grid>
  `,
}

export const GapSizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: none (0)</p>
        <mellow-grid .columns=${3} gap="none">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: xs (4px)</p>
        <mellow-grid .columns=${3} gap="xs">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: sm (8px)</p>
        <mellow-grid .columns=${3} gap="sm">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: md (12px)</p>
        <mellow-grid .columns=${3} gap="md">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: lg (20px)</p>
        <mellow-grid .columns=${3} gap="lg">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
      <div>
        <p style="margin-bottom: 8px; font-weight: 600;">Gap: xl (24px)</p>
        <mellow-grid .columns=${3} gap="xl">
          <div style=${boxStyle('#FF6F23')}>1</div>
          <div style=${boxStyle('#232222')}>2</div>
          <div style=${boxStyle('#c73307')}>3</div>
        </mellow-grid>
      </div>
    </div>
  `,
}

export const Responsive: Story = {
  render: () => html`
    <p style="margin-bottom: 8px; font-weight: 600;">Resize the window to see responsive behavior (CSS custom property driven)</p>
    <mellow-grid .columns=${4} gap="lg">
      <div style=${boxStyle('#FF6F23')}>Card 1</div>
      <div style=${boxStyle('#232222')}>Card 2</div>
      <div style=${boxStyle('#c73307')}>Card 3</div>
      <div style=${boxStyle('#f04706')}>Card 4</div>
      <div style=${boxStyle('#d3b69e')}>Card 5</div>
      <div style=${boxStyle('#e4d3c4')}>Card 6</div>
      <div style=${boxStyle('#FF6F23')}>Card 7</div>
      <div style=${boxStyle('#232222')}>Card 8</div>
    </mellow-grid>
  `,
}
