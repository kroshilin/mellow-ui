import { css } from 'lit'

export const textareaStyles = css`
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
  .textarea-helper {
    display: flex;
    flex: 1 0 0;
    flex-direction: column;
    gap: var(--mellow-space-1, 4px);
    min-height: 0;
  }

  /* Textarea container */
  .textarea-container {
    display: flex;
    flex: 1 0 0;
    min-height: 0;
    padding: var(--mellow-space-3-5, 15px);
    border-radius: var(--mellow-radius-2, 8px);
    border: var(--mellow-stroke-border, 1px) solid var(--mellow-border-input, white);
    background: var(--mellow-bg-surface-primary, white);
    transition: border-color 150ms ease;
    overflow: clip;
  }

  .textarea-container:hover {
    border-color: var(--mellow-border-secondary, #ead8be);
  }

  .textarea-container.focused {
    border-color: var(--mellow-border-brand, #ff6f23);
  }

  :host([error]) .textarea-container {
    border-color: var(--mellow-border-danger, #db4933);
    background: var(--mellow-bg-surface-danger, rgba(246, 132, 115, 0.16));
  }

  :host([disabled]) .textarea-container {
    border-color: var(--mellow-border-tertiary, #f5eddf);
    background: var(--mellow-bg-surface-tertiary, #f5eddf);
    cursor: not-allowed;
  }

  :host([disabled]) .textarea-container:hover {
    border-color: var(--mellow-border-tertiary, #f5eddf);
  }

  /* Native textarea */
  textarea {
    flex: 1 0 0;
    min-width: 0;
    min-height: 0;
    border: none;
    outline: none;
    background: transparent;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    color: var(--mellow-text-primary, #232222);
    padding: 0;
  }

  textarea::placeholder {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  :host([error]) textarea {
    color: var(--mellow-text-danger-600, #db4933);
  }

  :host([error]) textarea::placeholder {
    color: var(--mellow-text-danger-300, #fbb1a6);
  }

  :host([disabled]) textarea {
    color: var(--mellow-text-secondary, #8a8686);
    cursor: not-allowed;
  }

  :host([disabled]) textarea::placeholder {
    color: var(--mellow-text-secondary, #8a8686);
  }

  /* Helper / Error text + Character count */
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

  .helper-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--mellow-space-2, 8px);
  }

  .char-count {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-secondary, #8a8686);
    text-align: right;
    white-space: nowrap;
    flex-shrink: 0;
  }

  :host([error]) .char-count {
    color: var(--mellow-text-danger-600, #db4933);
  }
`
