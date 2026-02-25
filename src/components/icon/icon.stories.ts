import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './icon.js'
import './icons.js'
import { iconNames } from './icons.js'

/* ---- Meta ---- */

const meta: Meta = {
  title: 'Components/Icon',
  component: 'mellow-icon',
  argTypes: {
    name: {
      control: 'select',
      options: [...iconNames],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    label: { control: 'text' },
  },
  args: {
    name: 'activity',
    size: 'md',
    label: '',
  },
}

export default meta

type Story = StoryObj

/* ---- Stories ---- */

export const Default: Story = {
  render: (args) => html`
    <mellow-icon name=${args.name} size=${args.size} label=${args.label || ''}></mellow-icon>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      ${(['sm', 'md', 'lg', 'xl'] as const).map(
        (size) => html`
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <mellow-icon name="activity" size=${size}></mellow-icon>
            <span style="font-size: 12px; color: #767676;">${size}</span>
          </div>
        `
      )}
    </div>
  `,
}

export const WithLabel: Story = {
  render: () => html`
    <mellow-icon name="search" size="md" label="Search"></mellow-icon>
  `,
}

export const AllIcons: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 1rem;">
      ${iconNames.map(
        (name) => html`
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 0.5rem;">
            <mellow-icon name=${name} size="lg"></mellow-icon>
            <span style="font-size: 10px; color: #767676; text-align: center; word-break: break-word;">${name}</span>
          </div>
        `
      )}
    </div>
  `,
}

export const CustomIcons: Story = {
  render: () => {
    const custom = ['arrange', 'arrow-down-up', 'filter-2', 'filtered', 'mellow', 'search-listing', 'shield-check', 'sparkles']
    return html`
      <div style="display: flex; flex-wrap: wrap; gap: 1.5rem;">
        ${custom.map(
          (name) => html`
            <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
              <mellow-icon name=${name} size="xl"></mellow-icon>
              <span style="font-size: 12px; color: #767676;">${name}</span>
            </div>
          `
        )}
      </div>
    `
  },
}
