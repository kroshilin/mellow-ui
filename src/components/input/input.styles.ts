import { css } from 'lit'

export const inputStyles = css`
  :host {
    display: block;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-2, 8px);
  }

  /* Label */
  .label {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-secondary, #8a8686);
  }

  :host([error]) .label {
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* Input + Helper wrapper */
  .input-helper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-1, 4px);
  }

  /* Input container */
  .input-container {
    display: flex;
    align-items: center;
    border-radius: var(--mellow-radius-2, 8px);
    border: var(--mellow-stroke-border, 1px) solid var(--mellow-border-input, white);
    background: var(--mellow-bg-surface-primary, white);
    transition: border-color 150ms ease;
  }

  /* ---- Size: sm (32px) ---- */
  .input-container {
    height: 32px;
    padding: 1px var(--mellow-space-2-5, 11px);
    gap: var(--mellow-space-2, 8px);
  }

  :host([size='sm']) .input-container {
    height: 32px;
    padding: 1px var(--mellow-space-2-5, 11px);
    gap: var(--mellow-space-2, 8px);
  }

  :host([size='sm']) input {
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
  }

  :host([size='sm']) ::slotted([slot='icon-start']) {
    width: 16px;
    height: 16px;
  }

  /* ---- Size: md (42px) ---- */
  :host([size='md']) .input-container {
    height: 42px;
    padding: 1px var(--mellow-space-3, 13px);
    gap: var(--mellow-space-2-5, 10px);
  }

  :host([size='md']) input {
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
  }

  :host([size='md']) ::slotted([slot='icon-start']) {
    width: 20px;
    height: 20px;
  }

  /* ---- Size: xl (52px) ---- */
  :host([size='xl']) .input-container {
    height: 52px;
    padding: 1px var(--mellow-space-3-5, 15px);
    gap: var(--mellow-space-3, 12px);
  }

  :host([size='xl']) input {
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
  }

  :host([size='xl']) ::slotted([slot='icon-start']) {
    width: 24px;
    height: 24px;
  }

  /* ---- State: hover ---- */
  .input-container:hover {
    border-color: var(--mellow-border-secondary, #ead8be);
  }

  /* ---- State: focused ---- */
  .input-container.focused {
    border-color: var(--mellow-border-brand, #ff6f23);
  }

  /* ---- State: error ---- */
  :host([error]) .input-container {
    border-color: var(--mellow-border-danger, #db4933);
    background: var(--mellow-bg-surface-danger, rgba(246, 132, 115, 0.16));
  }

  /* ---- State: disabled ---- */
  :host([disabled]) .input-container {
    border-color: var(--mellow-border-tertiary, #f5eddf);
    background: var(--mellow-bg-surface-tertiary, #f5eddf);
    cursor: not-allowed;
  }

  :host([disabled]) .input-container:hover {
    border-color: var(--mellow-border-tertiary, #f5eddf);
  }

  /* Native input */
  input {
    flex: 1 0 0;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
    padding: 0;
  }

  input::placeholder {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  :host([error]) input {
    color: var(--mellow-text-danger-600, #db4933);
  }

  :host([error]) input::placeholder {
    color: var(--mellow-text-danger-300, #fbb1a6);
  }

  :host([disabled]) input {
    color: var(--mellow-text-secondary, #8a8686);
    cursor: not-allowed;
  }

  :host([disabled]) input::placeholder {
    color: var(--mellow-text-secondary, #8a8686);
  }

  /* Helper / Error text */
  .helper {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-secondary, #8a8686);
  }

  :host([error]) .helper {
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* Icon slots */
  ::slotted([slot='icon-start']) {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }

  ::slotted([slot='icon-end']) {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
  }

  /* Clear button */
  .clear-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0;
    color: var(--mellow-text-secondary, #8a8686);
  }

  .clear-btn:hover {
    color: var(--mellow-text-primary, #232222);
  }
`
