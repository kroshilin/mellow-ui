import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './avatar.js'

const meta: Meta = {
  title: 'Components/Avatar',
  component: 'mellow-avatar',
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    src: { control: 'text' },
    alt: { control: 'text' },
    name: { control: 'text' },
  },
  args: {
    size: 'md',
    src: '',
    alt: '',
    name: '',
  },
}

export default meta

type Story = StoryObj

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'User avatar',
  },
  render: (args) => html`
    <mellow-avatar
      size=${args.size}
      src=${args.src}
      alt=${args.alt}
      name=${args.name}
    ></mellow-avatar>
  `,
}

export const WithInitials: Story = {
  args: { name: 'John Doe' },
  render: (args) => html`
    <mellow-avatar
      size=${args.size}
      name=${args.name}
    ></mellow-avatar>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-avatar size="sm" name="Small"></mellow-avatar>
      <mellow-avatar size="md" name="Medium"></mellow-avatar>
      <mellow-avatar size="lg" name="Large"></mellow-avatar>
    </div>
  `,
}

export const Fallback: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <mellow-avatar name="John Doe"></mellow-avatar>
      <mellow-avatar></mellow-avatar>
    </div>
  `,
}

export const AvatarGroup: Story = {
  render: () => html`
    <div style="display: flex; align-items: center;">
      <mellow-avatar src="https://i.pravatar.cc/150?img=1" alt="User 1" style="margin-right: -8px; position: relative; z-index: 4;"></mellow-avatar>
      <mellow-avatar src="https://i.pravatar.cc/150?img=2" alt="User 2" style="margin-right: -8px; position: relative; z-index: 3;"></mellow-avatar>
      <mellow-avatar name="Alice Brown" style="margin-right: -8px; position: relative; z-index: 2;"></mellow-avatar>
      <mellow-avatar name="Bob Clark" style="position: relative; z-index: 1;"></mellow-avatar>
    </div>
  `,
}
