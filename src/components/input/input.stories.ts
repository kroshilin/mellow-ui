import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './input.js'

const meta: Meta = {
  title: 'Components/Input',
  component: 'mellow-input',
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'xl'],
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    clearable: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    error: { control: 'text' },
    helper: { control: 'text' },
  },
  args: {
    type: 'text',
    size: 'sm',
    disabled: false,
    required: false,
    clearable: false,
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
    <mellow-input
      type=${args.type}
      size=${args.size}
      placeholder=${args.placeholder}
      .value=${args.value}
      label=${args.label}
      error=${args.error}
      helper=${args.helper}
      ?disabled=${args.disabled}
      ?required=${args.required}
      ?clearable=${args.clearable}
    ></mellow-input>
  `,
}

export const SmallSize: Story = {
  args: { label: 'Label', placeholder: 'Input text', helper: 'Description', size: 'sm' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        placeholder=${args.placeholder}
        helper=${args.helper}
        size=${args.size}
      ></mellow-input>
    </div>
  `,
}

export const MediumSize: Story = {
  args: { label: 'Label', placeholder: 'Input text', helper: 'Description', size: 'md' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        placeholder=${args.placeholder}
        helper=${args.helper}
        size=${args.size}
      ></mellow-input>
    </div>
  `,
}

export const ExtraLargeSize: Story = {
  args: { label: 'Label', placeholder: 'Input text', helper: 'Description', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        placeholder=${args.placeholder}
        helper=${args.helper}
        size=${args.size}
      ></mellow-input>
    </div>
  `,
}

export const WithLabel: Story = {
  args: { label: 'Email address', placeholder: 'name@example.com', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        placeholder=${args.placeholder}
        size=${args.size}
      ></mellow-input>
    </div>
  `,
}

export const WithHelper: Story = {
  args: { label: 'Password', helper: 'Must be at least 8 characters', type: 'password', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        helper=${args.helper}
        type=${args.type}
        size=${args.size}
        placeholder="Enter password"
      ></mellow-input>
    </div>
  `,
}

export const WithError: Story = {
  args: { label: 'Label', error: 'Error description', value: 'Input text', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        error=${args.error}
        .value=${args.value}
        size=${args.size}
        placeholder="Input text"
      ></mellow-input>
    </div>
  `,
}

export const Disabled: Story = {
  args: { label: 'Label', disabled: true, value: 'Input text', helper: 'Description', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        ?disabled=${args.disabled}
        .value=${args.value}
        helper=${args.helper}
        size=${args.size}
      ></mellow-input>
    </div>
  `,
}

export const Clearable: Story = {
  args: { label: 'Label', clearable: true, value: 'Input text', helper: 'Description', size: 'xl' },
  render: (args) => html`
    <div style="max-width: 360px;">
      <mellow-input
        label=${args.label}
        ?clearable=${args.clearable}
        .value=${args.value}
        helper=${args.helper}
        size=${args.size}
        placeholder="Input text"
      ></mellow-input>
    </div>
  `,
}

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-input label="With start icon" placeholder="Input text" size="xl">
        <svg slot="icon-start" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/>
          <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </mellow-input>
      <mellow-input label="With end icon" placeholder="Input text" size="xl">
        <svg slot="icon-end" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="1.5"/>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </mellow-input>
    </div>
  `,
}

export const InputTypes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-input label="Text" type="text" placeholder="Plain text" size="xl"></mellow-input>
      <mellow-input label="Email" type="email" placeholder="name@example.com" size="xl"></mellow-input>
      <mellow-input label="Password" type="password" placeholder="Enter password" size="xl"></mellow-input>
      <mellow-input label="Number" type="number" placeholder="0" size="xl"></mellow-input>
      <mellow-input label="Tel" type="tel" placeholder="+1 (555) 000-0000" size="xl"></mellow-input>
      <mellow-input label="URL" type="url" placeholder="https://example.com" size="xl"></mellow-input>
      <mellow-input label="Search" type="search" placeholder="Search..." size="xl" clearable></mellow-input>
    </div>
  `,
}

export const AllSizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 360px;">
      <mellow-input label="Small (32px)" size="sm" placeholder="Input text" helper="Description">
        <svg slot="icon-start" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="5" r="3" stroke="currentColor" stroke-width="1.5"/>
          <path d="M3 14c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </mellow-input>
      <mellow-input label="Medium (42px)" size="md" placeholder="Input text" helper="Description">
        <svg slot="icon-start" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="7" r="3.5" stroke="currentColor" stroke-width="1.5"/>
          <path d="M4 18c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </mellow-input>
      <mellow-input label="Extra Large (52px)" size="xl" placeholder="Input text" helper="Description">
        <svg slot="icon-start" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/>
          <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </mellow-input>
    </div>
  `,
}

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
      <mellow-input label="Default" placeholder="Input text" helper="Description" size="xl"></mellow-input>
      <mellow-input label="With value" value="Input text" helper="Description" size="xl" clearable></mellow-input>
      <mellow-input label="With error (empty)" error="Error description" placeholder="Input text" size="xl"></mellow-input>
      <mellow-input label="With error (filled)" error="Error description" value="Input text" size="xl" clearable></mellow-input>
      <mellow-input label="Disabled (filled)" disabled value="Input text" helper="Description" size="xl"></mellow-input>
      <mellow-input label="Disabled (empty)" disabled placeholder="Input text" helper="Description" size="xl"></mellow-input>
    </div>
  `,
}
