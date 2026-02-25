import { css } from 'lit'

export const badgeStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    white-space: nowrap;
    box-sizing: border-box;
  }

  .content {
    display: inline-flex;
    align-items: center;
    gap: var(--mellow-space-1-5, 6px);
  }

  /* ---- Sizes ---- */

  :host,
  :host([size='s']) {
    height: 26px;
    padding: var(--mellow-space-1-5, 6px) var(--mellow-space-2, 8px);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    border-radius: var(--mellow-radius-2-5, 10px);
    gap: var(--mellow-space-1, 4px);
  }

  :host([size='m']) {
    height: 32px;
    padding: var(--mellow-space-1-5, 6px) var(--mellow-space-2, 8px);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    border-radius: var(--mellow-radius-3, 12px);
    gap: var(--mellow-space-1, 4px);
  }

  /* ---- Variants ---- */

  :host,
  :host([variant='default']) {
    background-color: var(--mellow-colors-pearl-bush-400-24, rgba(193, 148, 118, 0.24));
    color: var(--mellow-text-primary, #232222);
  }

  :host([variant='secondary']) {
    background-color: var(--mellow-colors-pearl-bush-400-12, rgba(193, 148, 118, 0.12));
    color: var(--mellow-text-primary, #232222);
  }

  :host([variant='accent']) {
    background-color: var(--mellow-colors-orange-400-16, rgba(252, 147, 86, 0.16));
    color: var(--mellow-text-brand, #ff6f23);
  }

  :host([variant='success']) {
    background-color: var(--mellow-bg-surface-success, rgba(94, 139, 127, 0.12));
    color: var(--mellow-text-success, #5e8b7f);
  }

  :host([variant='warning']) {
    background-color: var(--mellow-bg-surface-warning, rgba(255, 202, 27, 0.16));
    color: var(--mellow-text-warning, #e27f00);
  }

  :host([variant='error']) {
    background-color: var(--mellow-bg-surface-danger, rgba(246, 132, 115, 0.16));
    color: var(--mellow-text-danger-600, #db4933);
  }

  :host([variant='archive']) {
    background-color: var(--mellow-colors-shark-950-8, rgba(35, 34, 34, 0.08));
    color: var(--mellow-text-secondary, #8a8686);
  }

  /* ---- Icon slots ---- */

  ::slotted([slot='icon-start']),
  ::slotted([slot='icon-end']) {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: clip;
  }

  :host([size='s']) ::slotted([slot='icon-start']),
  :host([size='s']) ::slotted([slot='icon-end']),
  ::slotted([slot='icon-start']),
  ::slotted([slot='icon-end']) {
    width: 16px;
    height: 16px;
  }

  :host([size='m']) ::slotted([slot='icon-start']),
  :host([size='m']) ::slotted([slot='icon-end']) {
    width: 20px;
    height: 20px;
  }
`
