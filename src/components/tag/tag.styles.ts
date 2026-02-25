import { css } from 'lit'

export const tagStyles = css`
  :host {
    display: inline-flex;
    box-sizing: border-box;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    text-align: center;
    letter-spacing: 0;
    white-space: nowrap;
    box-sizing: border-box;
    transition: background-color 150ms ease;
    background-color: var(--mellow-bg-fill-chips-default, rgba(228, 211, 196, 0.64));
    color: var(--mellow-text-primary, #232222);
  }

  .tag:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }

  .content {
    display: inline-flex;
    align-items: center;
    gap: var(--mellow-space-1-5, 6px);
  }

  /* ---- Sizes ---- */

  :host .tag,
  :host([size='sm']) .tag {
    height: 32px;
    padding: 0 var(--mellow-space-3, 12px);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    gap: var(--mellow-space-2, 8px);
    border-radius: var(--mellow-radius-3, 12px);
  }

  :host([size='md']) .tag {
    height: 42px;
    padding: 0 var(--mellow-space-3-5, 14px);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    gap: var(--mellow-space-2, 8px);
    border-radius: var(--mellow-radius-4, 16px);
  }

  /* ---- States ---- */

  .tag:hover:not(:disabled) {
    background-color: var(--mellow-bg-fill-chips-hovered, #e4d3c4);
  }

  .tag:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  /* ---- Selected ---- */

  :host([selected]) .tag {
    background-color: var(--mellow-bg-fill-chips-pressed, #f6d8ba);
    color: var(--mellow-text-brand, #ff6f23);
  }

  :host([selected]) .tag:hover:not(:disabled) {
    background-color: var(--mellow-bg-fill-chips-pressed, #f6d8ba);
  }

  /* ---- Icon slots ---- */

  ::slotted([slot='icon-start']) {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: clip;
  }

  :host([size='sm']) ::slotted([slot='icon-start']),
  ::slotted([slot='icon-start']) {
    width: 16px;
    height: 16px;
  }

  :host([size='md']) ::slotted([slot='icon-start']) {
    width: 20px;
    height: 20px;
  }

  /* ---- Counter slot ---- */

  ::slotted([slot='counter']) {
    flex-shrink: 0;
  }

  /* ---- Remove button ---- */

  .remove-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    color: inherit;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    transition: opacity 150ms ease;
  }

  .remove-btn:hover {
    opacity: 0.7;
  }

  .remove-btn:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 1px;
  }

  .tag:disabled .remove-btn {
    cursor: not-allowed;
  }
`
