import type { Meta, StoryObj } from '@storybook/web-components'
import { html } from 'lit'
import './pagination.js'

const meta: Meta = {
  title: 'Components/Pagination',
  component: 'mellow-pagination',
  argTypes: {
    total: { control: 'number' },
    page: { control: 'number' },
    pageSize: { control: 'number' },
    siblingCount: { control: 'number' },
    type: {
      control: 'select',
      options: ['default', 'icons', 'prev-next'],
    },
  },
  args: {
    total: 30,
    page: 2,
    pageSize: 10,
    siblingCount: 1,
    type: 'default',
  },
}

export default meta

type Story = StoryObj

/* ---------- Type: Default ---------- */

export const Default: Story = {
  args: { total: 30, page: 2, pageSize: 10, type: 'default' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

export const DefaultFirstPage: Story = {
  name: 'Default / First page',
  args: { total: 30, page: 1, pageSize: 10, type: 'default' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

export const DefaultLastPage: Story = {
  name: 'Default / Last page',
  args: { total: 30, page: 3, pageSize: 10, type: 'default' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

/* ---------- Type: Icons ---------- */

export const WithIcons: Story = {
  name: 'With Icons',
  args: { total: 30, page: 2, pageSize: 10, type: 'icons' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

export const WithIconsFirstPage: Story = {
  name: 'With Icons / First page',
  args: { total: 30, page: 1, pageSize: 10, type: 'icons' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

/* ---------- Type: Previous & Next ---------- */

export const PrevNext: Story = {
  name: 'Previous & Next',
  args: { total: 50, page: 3, pageSize: 10, type: 'prev-next' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

export const PrevNextFirstPage: Story = {
  name: 'Previous & Next / First page',
  args: { total: 50, page: 1, pageSize: 10, type: 'prev-next' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

/* ---------- More Pages (ellipsis) ---------- */

export const MorePages: Story = {
  name: 'More Pages (ellipsis)',
  args: { total: 1000, page: 2, pageSize: 10, type: 'icons' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

export const MorePagesMiddle: Story = {
  name: 'More Pages / Middle',
  args: { total: 1000, page: 50, pageSize: 10, type: 'icons' },
  render: (args) => html`
    <mellow-pagination
      total=${args.total}
      page=${args.page}
      page-size=${args.pageSize}
      sibling-count=${args.siblingCount}
      type=${args.type}
    ></mellow-pagination>
  `,
}

/* ---------- All types side-by-side ---------- */

export const AllTypes: Story = {
  name: 'All Types',
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px;">
      <div>
        <div style="margin-bottom: 8px; font-size: 12px; color: #8a8686;">Default</div>
        <mellow-pagination total="30" page="2" page-size="10"></mellow-pagination>
      </div>
      <div>
        <div style="margin-bottom: 8px; font-size: 12px; color: #8a8686;">With Icons</div>
        <mellow-pagination total="30" page="2" page-size="10" type="icons"></mellow-pagination>
      </div>
      <div>
        <div style="margin-bottom: 8px; font-size: 12px; color: #8a8686;">Previous &amp; Next</div>
        <mellow-pagination total="30" page="2" page-size="10" type="prev-next"></mellow-pagination>
      </div>
      <div>
        <div style="margin-bottom: 8px; font-size: 12px; color: #8a8686;">More Pages (with ellipsis)</div>
        <mellow-pagination total="1000" page="2" page-size="10" type="icons"></mellow-pagination>
      </div>
    </div>
  `,
}
