import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './accordion.js'
import './accordion-item.js'

const meta: Meta = {
  title: 'Components/Accordion',
  component: 'mellow-accordion',
  argTypes: {
    multiple: { control: 'boolean' },
  },
  args: {
    multiple: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-accordion ?multiple=${args.multiple}>
      <mellow-accordion-item header="What is Mellow?">
        Mellow is a design system built with Lit web components.
      </mellow-accordion-item>
      <mellow-accordion-item header="How do I install it?">
        Install via npm: npm install @mellow/ds
      </mellow-accordion-item>
      <mellow-accordion-item header="Is it accessible?">
        Yes, all components follow WAI-ARIA guidelines.
      </mellow-accordion-item>
    </mellow-accordion>
  `,
}

export const SingleOpen: Story = {
  render: () => html`
    <mellow-accordion>
      <mellow-accordion-item header="First section" open>
        This section is open by default. Opening another will close this one.
      </mellow-accordion-item>
      <mellow-accordion-item header="Second section">
        Second section content.
      </mellow-accordion-item>
      <mellow-accordion-item header="Third section">
        Third section content.
      </mellow-accordion-item>
    </mellow-accordion>
  `,
}

export const MultipleOpen: Story = {
  render: () => html`
    <mellow-accordion multiple>
      <mellow-accordion-item header="First section" open>
        This section is open. Multiple sections can be open at once.
      </mellow-accordion-item>
      <mellow-accordion-item header="Second section" open>
        This section is also open.
      </mellow-accordion-item>
      <mellow-accordion-item header="Third section">
        This section is closed.
      </mellow-accordion-item>
    </mellow-accordion>
  `,
}

export const WithDisabled: Story = {
  render: () => html`
    <mellow-accordion>
      <mellow-accordion-item header="Enabled section">
        This section can be toggled.
      </mellow-accordion-item>
      <mellow-accordion-item header="Disabled section" disabled>
        This section cannot be toggled.
      </mellow-accordion-item>
      <mellow-accordion-item header="Another enabled section">
        This section can also be toggled.
      </mellow-accordion-item>
    </mellow-accordion>
  `,
}

export const PreOpened: Story = {
  render: () => html`
    <mellow-accordion>
      <mellow-accordion-item header="Closed section">
        First section content.
      </mellow-accordion-item>
      <mellow-accordion-item header="Pre-opened section" open>
        This section starts open via the open attribute.
      </mellow-accordion-item>
      <mellow-accordion-item header="Another closed section">
        Third section content.
      </mellow-accordion-item>
    </mellow-accordion>
  `,
}
