import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './textarea.js'

const meta: Meta = {
  title: 'Components/Textarea',
  component: 'mellow-textarea',
  argTypes: {
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    rows: { control: 'number' },
    maxlength: { control: 'number' },
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'both'],
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    error: { control: 'text' },
    helper: { control: 'text' },
  },
  args: {
    disabled: false,
    required: false,
    rows: 3,
    maxlength: 0,
    resize: 'vertical',
    label: '',
    placeholder: 'Input text',
    value: '',
    error: '',
    helper: '',
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        placeholder=${args.placeholder}
        .value=${args.value}
        label=${args.label}
        error=${args.error}
        helper=${args.helper}
        rows=${args.rows}
        maxlength=${args.maxlength}
        resize=${args.resize}
        ?disabled=${args.disabled}
        ?required=${args.required}
      ></mellow-textarea>
    </div>
  `,
}

export const WithLabel: Story = {
  args: { label: 'Label', placeholder: 'Input text', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        placeholder=${args.placeholder}
        maxlength=${args.maxlength}
        rows=${args.rows}
      ></mellow-textarea>
    </div>
  `,
}

export const Filled: Story = {
  args: { label: 'Label', value: 'Input text', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        .value=${args.value}
        maxlength=${args.maxlength}
        rows=${args.rows}
      ></mellow-textarea>
    </div>
  `,
}

export const WithHelper: Story = {
  args: { label: 'Label', helper: 'Maximum 500 characters', maxlength: 500 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        helper=${args.helper}
        maxlength=${args.maxlength}
        placeholder="Input text"
        rows=${args.rows}
      ></mellow-textarea>
    </div>
  `,
}

export const WithError: Story = {
  args: { label: 'Label', error: 'This field is required', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        error=${args.error}
        maxlength=${args.maxlength}
        placeholder="Input text"
      ></mellow-textarea>
    </div>
  `,
}

export const ErrorFilled: Story = {
  args: { label: 'Label', error: 'This field is required', value: 'Input text', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        error=${args.error}
        .value=${args.value}
        maxlength=${args.maxlength}
      ></mellow-textarea>
    </div>
  `,
}

export const Disabled: Story = {
  args: { label: 'Label', disabled: true, placeholder: 'Input text', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        ?disabled=${args.disabled}
        placeholder=${args.placeholder}
        maxlength=${args.maxlength}
      ></mellow-textarea>
    </div>
  `,
}

export const DisabledFilled: Story = {
  args: { label: 'Label', disabled: true, value: 'Input text', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        ?disabled=${args.disabled}
        .value=${args.value}
        maxlength=${args.maxlength}
      ></mellow-textarea>
    </div>
  `,
}

export const WithCharacterCount: Story = {
  args: { label: 'Label', maxlength: 256 },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-textarea
        label=${args.label}
        maxlength=${args.maxlength}
        placeholder="Input text"
      ></mellow-textarea>
    </div>
  `,
}

export const CustomRows: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-textarea label="2 rows" rows="2" placeholder="Compact" maxlength="256"></mellow-textarea>
      <mellow-textarea label="5 rows" rows="5" placeholder="Medium" maxlength="256"></mellow-textarea>
      <mellow-textarea label="8 rows" rows="8" placeholder="Large" maxlength="256"></mellow-textarea>
    </div>
  `,
}

export const ResizeOptions: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-textarea label="Vertical resize (default)" resize="vertical" placeholder="Drag to resize vertically" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Both directions" resize="both" placeholder="Drag to resize in any direction" maxlength="256"></mellow-textarea>
      <mellow-textarea label="No resize" resize="none" placeholder="Cannot be resized" maxlength="256"></mellow-textarea>
    </div>
  `,
}

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-textarea label="Default (empty)" placeholder="Input text" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Filled" value="Input text" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Error (empty)" error="Error description" placeholder="Input text" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Error (filled)" error="Error description" value="Input text" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Disabled (empty)" disabled placeholder="Input text" maxlength="256"></mellow-textarea>
      <mellow-textarea label="Disabled (filled)" disabled value="Input text" maxlength="256"></mellow-textarea>
    </div>
  `,
}
