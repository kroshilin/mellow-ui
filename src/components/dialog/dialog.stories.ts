import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './dialog.js'

const meta: Meta = {
  title: 'Components/Dialog',
  component: 'mellow-dialog',
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'full'],
    },
    dismissible: { control: 'boolean' },
  },
  args: {
    size: 'md',
    dismissible: true,
  },
}

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <button id="open-btn" @click=${() => {
      const dialog = document.querySelector('#demo-dialog') as HTMLElement & { open: boolean }
      if (dialog) dialog.open = true
    }}>Open Dialog</button>
    <mellow-dialog
      id="demo-dialog"
      size=${args.size}
      ?dismissible=${args.dismissible}
      @mellow-close=${() => {
        const dialog = document.querySelector('#demo-dialog') as HTMLElement & { open: boolean }
        if (dialog) dialog.open = false
      }}
    >
      <span slot="header">Dialog Title</span>
      <p>This is the dialog body content.</p>
      <span slot="footer">
        <mellow-button variant="secondary" @click=${() => {
          const dialog = document.querySelector('#demo-dialog') as HTMLElement & { open: boolean }
          if (dialog) dialog.open = false
        }}>Cancel</mellow-button>
        <mellow-button variant="primary">Confirm</mellow-button>
      </span>
    </mellow-dialog>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${(['sm', 'md', 'lg', 'full'] as const).map(
        (size) => html`
          <button @click=${() => {
            const dialog = document.querySelector('#dialog-' + size) as HTMLElement & { open: boolean }
            if (dialog) dialog.open = true
          }}>Open ${size}</button>
          <mellow-dialog
            id="dialog-${size}"
            size=${size}
            @mellow-close=${() => {
              const dialog = document.querySelector('#dialog-' + size) as HTMLElement & { open: boolean }
              if (dialog) dialog.open = false
            }}
          >
            <span slot="header">${size.toUpperCase()} Dialog</span>
            <p>This is a ${size} dialog.</p>
          </mellow-dialog>
        `
      )}
    </div>
  `,
}

export const WithContent: Story = {
  render: () => html`
    <button @click=${() => {
      const dialog = document.querySelector('#content-dialog') as HTMLElement & { open: boolean }
      if (dialog) dialog.open = true
    }}>Open Dialog</button>
    <mellow-dialog
      id="content-dialog"
      @mellow-close=${() => {
        const dialog = document.querySelector('#content-dialog') as HTMLElement & { open: boolean }
        if (dialog) dialog.open = false
      }}
    >
      <span slot="header">Terms of Service</span>
      <div>
        <p>Please read and accept the terms of service before continuing.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
      </div>
      <span slot="footer">
        <mellow-button variant="secondary" @click=${() => {
          const dialog = document.querySelector('#content-dialog') as HTMLElement & { open: boolean }
          if (dialog) dialog.open = false
        }}>Decline</mellow-button>
        <mellow-button variant="primary">Accept</mellow-button>
      </span>
    </mellow-dialog>
  `,
}

export const NonDismissible: Story = {
  render: () => html`
    <button @click=${() => {
      const dialog = document.querySelector('#nd-dialog') as HTMLElement & { open: boolean }
      if (dialog) dialog.open = true
    }}>Open Non-Dismissible</button>
    <mellow-dialog
      id="nd-dialog"
      .dismissible=${false}
    >
      <span slot="header">Required Action</span>
      <p>You must complete this action before continuing. This dialog cannot be dismissed.</p>
      <span slot="footer">
        <mellow-button variant="primary" @click=${() => {
          const dialog = document.querySelector('#nd-dialog') as HTMLElement & { open: boolean }
          if (dialog) dialog.open = false
        }}>I Understand</mellow-button>
      </span>
    </mellow-dialog>
  `,
}
