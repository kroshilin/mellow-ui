import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './progress.js'
import './stepper.js'
import './stepper-dots.js'
import './step.js'
import './step-timeline.js'

/* ============================
   Progress (continuous bar)
   ============================ */

const progressMeta: Meta = {
  title: 'Components/Progress',
  component: 'mellow-progress',
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    max: { control: 'number' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    label: { control: 'text' },
  },
  args: {
    value: 0,
    max: 100,
    size: 'md',
    label: '',
  },
}

export default progressMeta

type Story = StoryObj

export const Default: Story = {
  render: (args) => html`
    <mellow-progress
      value=${args.value}
      max=${args.max}
      size=${args.size}
      label=${args.label}
    ></mellow-progress>
  `,
}

export const HalfFull: Story = {
  args: { value: 50 },
  render: (args) => html`
    <mellow-progress value=${args.value} max=${args.max} size=${args.size}></mellow-progress>
  `,
}

export const Complete: Story = {
  args: { value: 100 },
  render: (args) => html`
    <mellow-progress value=${args.value} max=${args.max} size=${args.size}></mellow-progress>
  `,
}

export const WithLabel: Story = {
  args: { value: 75, label: 'Uploading...' },
  render: (args) => html`
    <mellow-progress
      value=${args.value}
      max=${args.max}
      size=${args.size}
      label=${args.label}
    ></mellow-progress>
  `,
}

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
      <mellow-progress value="60" size="sm" label="Small"></mellow-progress>
      <mellow-progress value="60" size="md" label="Medium"></mellow-progress>
      <mellow-progress value="60" size="lg" label="Large"></mellow-progress>
    </div>
  `,
}

/* ============================
   Stepper (segmented bar)
   ============================ */

export const StepperDefault: Story = {
  name: 'Stepper / Default',
  render: () => html`
    <div style="max-width: 400px;">
      <mellow-stepper total-steps="7" current="0" label="Order progress"></mellow-stepper>
    </div>
  `,
}

export const StepperMidway: Story = {
  name: 'Stepper / Midway',
  render: () => html`
    <div style="max-width: 400px;">
      <mellow-stepper total-steps="7" current="3" label="Order progress"></mellow-stepper>
    </div>
  `,
}

export const StepperComplete: Story = {
  name: 'Stepper / Complete',
  render: () => html`
    <div style="max-width: 400px;">
      <mellow-stepper total-steps="7" current="6" label="Order progress"></mellow-stepper>
    </div>
  `,
}

export const StepperAllStates: Story = {
  name: 'Stepper / All States',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
      ${Array.from({ length: 8 }, (_, i) => html`
        <mellow-stepper total-steps="7" current="${i}" label="Step ${i}"></mellow-stepper>
      `)}
    </div>
  `,
}

/* ============================
   Stepper Dots
   ============================ */

export const DotsDefault: Story = {
  name: 'Stepper Dots / Default',
  render: () => html`
    <mellow-stepper-dots total-steps="7" current="0" label="Photo gallery"></mellow-stepper-dots>
  `,
}

export const DotsMidway: Story = {
  name: 'Stepper Dots / Midway',
  render: () => html`
    <mellow-stepper-dots total-steps="7" current="3" label="Photo gallery"></mellow-stepper-dots>
  `,
}

export const DotsComplete: Story = {
  name: 'Stepper Dots / Complete',
  render: () => html`
    <mellow-stepper-dots total-steps="7" current="6" label="Photo gallery"></mellow-stepper-dots>
  `,
}

export const DotsAllStates: Story = {
  name: 'Stepper Dots / All States',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${Array.from({ length: 8 }, (_, i) => html`
        <mellow-stepper-dots total-steps="7" current="${i}" label="Step ${i}"></mellow-stepper-dots>
      `)}
    </div>
  `,
}

/* ============================
   Step (labeled step items)
   ============================ */

export const StepDesktop: Story = {
  name: 'Step / Desktop Variants',
  render: () => html`
    <div style="display: flex; gap: 0; align-items: flex-start;">
      <mellow-step state="completed" size="desktop" title="Step Title" subtitle="Step Subtitle"></mellow-step>
      <mellow-step state="current" size="desktop" title="Step Title" subtitle="Step Subtitle"></mellow-step>
      <mellow-step state="further" size="desktop" title="Step Title" subtitle="Step Subtitle"></mellow-step>
    </div>
  `,
}

export const StepMobile: Story = {
  name: 'Step / Mobile Variants',
  render: () => html`
    <div style="display: flex; gap: 0; align-items: flex-start;">
      <mellow-step state="completed" size="mobile" title="Step Title" subtitle="Step Subtitle"></mellow-step>
      <mellow-step state="current" size="mobile" title="Step Title" subtitle="Step Subtitle"></mellow-step>
      <mellow-step state="further" size="mobile" title="Step Title" subtitle="Step Subtitle"></mellow-step>
    </div>
  `,
}

export const StepNoLine: Story = {
  name: 'Step / Without Line',
  render: () => html`
    <mellow-step state="completed" size="desktop" title="First Step" subtitle="No preceding line" .showLine=${false}></mellow-step>
  `,
}

/* ============================
   Step Timeline
   ============================ */

export const TimelineHorizontal: Story = {
  name: 'Step Timeline / Horizontal',
  render: () => html`
    <div style="display: flex; gap: 1rem;">
      <mellow-step-timeline direction="horizontal" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
      <mellow-step-timeline direction="horizontal" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
      <mellow-step-timeline direction="horizontal" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
    </div>
  `,
}

export const TimelineVertical: Story = {
  name: 'Step Timeline / Vertical',
  render: () => html`
    <div style="display: flex; flex-direction: column;">
      <mellow-step-timeline direction="vertical" position="first" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
      <mellow-step-timeline direction="vertical" position="middle" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
      <mellow-step-timeline direction="vertical" position="middle" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
      <mellow-step-timeline direction="vertical" position="last" title="Step Title" subtitle="Step Subtitle"></mellow-step-timeline>
    </div>
  `,
}
