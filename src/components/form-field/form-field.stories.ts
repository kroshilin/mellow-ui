import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './form-field.js'
import '../input/input.js'
import '../textarea/textarea.js'

const meta: Meta = {
  title: 'Components/FormField',
  component: 'mellow-form-field',
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
  },
  args: {
    label: '',
    hint: '',
    error: '',
    required: false,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-form-field
      label=${args.label}
      hint=${args.hint}
      error=${args.error}
      ?required=${args.required}
    >
      <mellow-input placeholder="Enter value..."></mellow-input>
    </mellow-form-field>
  `,
}

export const WithLabel: Story = {
  args: { label: 'Email address' },
  render: (args) => html`
    <mellow-form-field label=${args.label}>
      <mellow-input placeholder="name@example.com"></mellow-input>
    </mellow-form-field>
  `,
}

export const WithHint: Story = {
  args: { label: 'Password', hint: 'Must be at least 8 characters' },
  render: (args) => html`
    <mellow-form-field label=${args.label} hint=${args.hint}>
      <mellow-input type="password" placeholder="Enter password"></mellow-input>
    </mellow-form-field>
  `,
}

export const WithError: Story = {
  args: { label: 'Email', error: 'Please enter a valid email address' },
  render: (args) => html`
    <mellow-form-field label=${args.label} error=${args.error}>
      <mellow-input value="invalid-email" placeholder="name@example.com"></mellow-input>
    </mellow-form-field>
  `,
}

export const Required: Story = {
  args: { label: 'Full name', required: true },
  render: (args) => html`
    <mellow-form-field label=${args.label} ?required=${args.required}>
      <mellow-input placeholder="Enter your name"></mellow-input>
    </mellow-form-field>
  `,
}

export const WithInput: Story = {
  args: { label: 'Username', hint: 'Choose a unique username' },
  render: (args) => html`
    <div style="max-width: 320px;">
      <mellow-form-field label=${args.label} hint=${args.hint}>
        <mellow-input placeholder="johndoe"></mellow-input>
      </mellow-form-field>
    </div>
  `,
}

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 320px;">
      <mellow-form-field label="Default">
        <mellow-input placeholder="Default state"></mellow-input>
      </mellow-form-field>

      <mellow-form-field label="With hint" hint="This is helpful hint text">
        <mellow-input placeholder="With hint"></mellow-input>
      </mellow-form-field>

      <mellow-form-field label="With error" error="This field is required">
        <mellow-input placeholder="With error"></mellow-input>
      </mellow-form-field>

      <mellow-form-field label="Required field" required>
        <mellow-input placeholder="Required"></mellow-input>
      </mellow-form-field>

      <mellow-form-field label="Required with error" required error="Please fill in this field">
        <mellow-input placeholder="Required with error"></mellow-input>
      </mellow-form-field>

      <mellow-form-field label="With textarea" hint="Write a short bio">
        <mellow-textarea placeholder="Tell us about yourself..." rows="3"></mellow-textarea>
      </mellow-form-field>

      <mellow-form-field label="Error with hint overridden" hint="This hint is hidden" error="Error takes priority">
        <mellow-input placeholder="Error overrides hint"></mellow-input>
      </mellow-form-field>
    </div>
  `,
}
