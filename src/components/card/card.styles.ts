import { css } from 'lit'

export const cardStyles = css`
  :host {
    display: block;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
  }

  .card {
    border-radius: var(--mellow-space-5, 20px);
    overflow: hidden;
  }

  /* ---- Variants ---- */

  /* Elevated (default) */
  :host([variant='elevated']) .card,
  .card {
    background: var(--mellow-colors-bg-surface-primary, #ffffff);
  }

  /* Outlined */
  :host([variant='outlined']) .card {
    background: var(--mellow-colors-bg-surface-primary, #ffffff);
    border: 1px solid var(--mellow-colors-merino-100, #f5eddf);
  }

  /* Filled */
  :host([variant='filled']) .card {
    background: var(--mellow-colors-bg-surface-tertiary, #f5eddf);
  }

  /* ---- Size ---- */

  :host([size='compact']) .card,
  .card {
    padding: var(--mellow-space-5, 20px);
  }

  :host([size='large']) .card {
    padding: var(--mellow-space-6, 24px) var(--mellow-space-6, 24px) var(--mellow-space-4, 16px);
  }

  /* ---- Inner layout ---- */

  .content {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-5, 20px);
    align-items: flex-start;
  }

  /* ---- Header ---- */

  .header {
    display: flex;
    gap: var(--mellow-space-3, 12px);
    align-items: center;
    width: 100%;
  }

  .header-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    border-radius: var(--mellow-radii-xl, 12px);
    background: var(--mellow-colors-bg-secondary-translucent, rgba(228, 211, 196, 0.64));
    padding: 9px;
    box-sizing: border-box;
  }

  .header-icon ::slotted(*) {
    width: 24px;
    height: 24px;
  }

  .header-text {
    display: flex;
    flex-direction: column;
    flex: 1 0 0;
    min-width: 0;
    justify-content: center;
  }

  .header-title {
    font-size: var(--mellow-typography-font-size-md, 18px);
    font-weight: var(--mellow-typography-font-weight-medium, 500);
    line-height: var(--mellow-typography-line-height-md, 24px);
    color: var(--mellow-colors-shark-950, #232222);
    margin: 0;
  }

  .header-subtitle {
    font-size: var(--mellow-typography-font-size-sm, 14px);
    font-weight: var(--mellow-typography-font-weight-regular, 400);
    line-height: var(--mellow-typography-line-height-sm, 18px);
    color: var(--mellow-colors-shark-400, #8a8686);
    margin: 0;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-3, 12px);
    flex-shrink: 0;
  }

  /* ---- Body ---- */

  .body {
    width: 100%;
  }

  /* ---- Disabled state ---- */

  :host([disabled]) {
    pointer-events: none;
  }

  :host([disabled]) .card {
    background: var(--mellow-colors-bg-surface-tertiary, #f5eddf);
  }
`
