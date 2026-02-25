import { css } from 'lit'

export const tableStyles = css`
  :host {
    display: block;
    overflow-x: auto;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
  }

  /* ---- Table ---- */

  table {
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
  }

  /* ---- Head Cell ---- */

  thead th {
    height: 40px;
    padding: 0 var(--mellow-space-6, 24px);
    background-color: var(--mellow-button-secondary-default, #ede2d6);
    border-bottom: 1px solid var(--mellow-border-tertiary, #f5eddf);
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-size: var(--mellow-font-size-12, 12px);
    font-weight: var(--mellow-typography-font-weight-regular, 400);
    line-height: var(--mellow-line-height-14, 14px);
    letter-spacing: 0;
    color: var(--mellow-text-primary, #232222);
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: middle;
  }

  thead th.sortable {
    cursor: pointer;
    user-select: none;
    padding-left: var(--mellow-space-6, 24px);
    padding-right: var(--mellow-space-4, 16px);
  }

  thead th.sortable:hover {
    background-color: var(--mellow-button-secondary-hovered, #e4d3c4);
  }

  thead th.sortable:active {
    background-color: var(--mellow-button-secondary-pressed, #d3b69e);
  }

  thead th.sorted {
    background-color: var(--mellow-button-secondary-hovered, #e4d3c4);
  }

  .th-content {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-1, 4px);
    min-width: 0;
    flex: 1 0 0;
  }

  .th-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .sort-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-left: auto;
    color: var(--mellow-text-primary, #232222);
  }

  .sort-icon svg {
    width: 16px;
    height: 16px;
  }

  /* ---- Body Cell (Size M) ---- */

  tbody td {
    height: var(--mellow-space-14, 56px);
    padding: 0 var(--mellow-space-6, 24px);
    background-color: var(--mellow-colors-bg-surface-primary, #ffffff);
    border-bottom: 1px solid var(--mellow-border-tertiary, #f5eddf);
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-size: var(--mellow-font-size-14, 14px);
    font-weight: var(--mellow-typography-font-weight-regular, 400);
    line-height: var(--mellow-line-height-18, 18px);
    letter-spacing: 0;
    color: var(--mellow-text-primary, #232222);
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---- Size L ---- */

  :host([size='l']) tbody td {
    height: 74px;
    padding: var(--mellow-space-2-5, 10px) var(--mellow-space-6, 24px);
    vertical-align: top;
  }

  /* ---- Row hover state ---- */

  :host([hoverable]) tbody tr:hover td {
    background-color: var(--mellow-colors-bg-surface-secondary, #faf6f2);
  }

  /* ---- Row selected state ---- */

  tbody tr.selected td {
    background-color: var(--mellow-colors-bg-surface-brand, #fcf2e8);
  }

  /* ---- Striped rows ---- */

  :host([striped]) tbody tr:nth-child(even) td {
    background-color: var(--mellow-colors-bg-surface-secondary, #faf6f2);
  }

  /* ---- Column borders ---- */

  :host([bordered]) tbody td {
    border-left: 1px solid var(--mellow-border-tertiary, #f5eddf);
  }

  :host([bordered]) tbody td:first-child {
    border-left: none;
  }

  /* ---- Footer ---- */

  .table-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 56px;
    padding: 12px 16px;
    background-color: var(--mellow-colors-bg-surface-primary, #ffffff);
    border-bottom: 1px solid var(--mellow-border-tertiary, #f5eddf);
    border-left: 1px solid var(--mellow-border-tertiary, #f5eddf);
    border-right: 1px solid var(--mellow-border-tertiary, #f5eddf);
    border-bottom-left-radius: var(--mellow-radius-1-5, 6px);
    border-bottom-right-radius: var(--mellow-radius-1-5, 6px);
    overflow: clip;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-size: var(--mellow-font-size-14, 14px);
    font-weight: var(--mellow-typography-font-weight-regular, 400);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-secondary, #8a8686);
  }

  .footer-pagination {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-2, 8px);
  }

  .footer-info {
    white-space: nowrap;
  }

  .footer-info .highlight {
    color: var(--mellow-text-primary, #232222);
  }

  .footer-rows {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-2, 8px);
    height: 32px;
    padding: 0 var(--mellow-space-3, 12px);
    background-color: var(--mellow-button-secondary-default, #ede2d6);
    border-radius: var(--mellow-radius-1-5, 6px);
    cursor: pointer;
    border: none;
    font-family: inherit;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
  }

  .footer-rows:hover {
    background-color: var(--mellow-button-secondary-hovered, #e4d3c4);
  }

  .footer-rows svg {
    width: 20px;
    height: 20px;
  }

  .footer-nav {
    display: flex;
    align-items: center;
    height: 32px;
    border-radius: 6px;
    overflow: clip;
  }

  .footer-nav-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 8px;
    height: 100%;
    background-color: var(--mellow-colors-bg-secondary, #ede2d6);
    border: none;
    cursor: pointer;
    color: var(--mellow-text-primary, #232222);
  }

  .footer-nav-btn:hover {
    background-color: var(--mellow-button-secondary-hovered, #e4d3c4);
  }

  .footer-nav-btn:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .footer-nav-btn svg {
    width: 16px;
    height: 16px;
  }

  /* ---- Empty state ---- */

  .empty-row td {
    text-align: center;
    color: var(--mellow-text-secondary, #8a8686);
    font-style: italic;
  }

  /* ---- Focus visible ---- */

  thead th.sortable:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .footer-rows:focus-visible,
  .footer-nav-btn:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }
`
