import { css } from 'lit'

export const buttonStyles = css`
  :host {
    display: inline-block;
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    border: none;
    border-radius: var(--mellow-radius-2, 8px);
    cursor: pointer;
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    line-height: var(--mellow-line-height-md, 22px);
    text-align: center;
    letter-spacing: 0;
    transition: background-color 150ms ease;
  }

  button:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #FF6F23);
    outline-offset: 2px;
  }

  /* ---- Sizes ---- */

  :host([size='sm']) button {
    height: 34px;
    padding: 0 var(--mellow-space-3, 12px);
    font-size: var(--mellow-font-size-sm, 14px);
    gap: var(--mellow-space-1, 4px);
  }

  button,
  :host([size='md']) button {
    height: 42px;
    padding: 0 var(--mellow-space-5, 20px);
    font-size: var(--mellow-font-size-md, 16px);
    gap: var(--mellow-space-2, 8px);
  }

  :host([size='lg']) button {
    height: 50px;
    padding: 0 var(--mellow-space-6, 24px);
    font-size: var(--mellow-font-size-lg, 18px);
    gap: var(--mellow-space-2, 8px);
  }

  /* ---- Variants ---- */

  /* Primary (default) */
  :host([variant='primary']) button,
  button {
    background-color: var(--mellow-button-primary-default, #232222);
    color: var(--mellow-text-inverse, #ffffff);
  }
  :host([variant='primary']) button:hover:not(:disabled),
  button:hover:not(:disabled) {
    background-color: var(--mellow-button-primary-hovered, #000000);
  }
  :host([variant='primary']) button:active:not(:disabled),
  button:active:not(:disabled) {
    background-color: var(--mellow-button-primary-pressed, #000000);
  }

  /* Secondary */
  :host([variant='secondary']) button {
    background-color: var(--mellow-button-secondary-default, #ede2d6);
    color: var(--mellow-text-primary, #232222);
  }
  :host([variant='secondary']) button:hover:not(:disabled) {
    background-color: var(--mellow-button-secondary-hovered, #e4d3c4);
  }
  :host([variant='secondary']) button:active:not(:disabled) {
    background-color: var(--mellow-button-secondary-pressed, #d3b69e);
  }

  /* Brand */
  :host([variant='brand']) button {
    background-color: var(--mellow-button-brand-default, #ff6f23);
    color: var(--mellow-text-inverse, #ffffff);
  }
  :host([variant='brand']) button:hover:not(:disabled) {
    background-color: var(--mellow-button-brand-hovered, #f04706);
  }
  :host([variant='brand']) button:active:not(:disabled) {
    background-color: var(--mellow-button-brand-pressed, #c73307);
  }

  /* Link (transparent) */
  :host([variant='link']) button {
    background-color: transparent;
    color: var(--mellow-text-brand, #ff6f23);
  }
  :host([variant='link']) button:hover:not(:disabled) {
    background-color: var(--mellow-button-transparent-hovered, rgba(35, 34, 34, 0.04));
  }
  :host([variant='link']) button:active:not(:disabled) {
    background-color: var(--mellow-button-transparent-pressed, rgba(35, 34, 34, 0.08));
  }

  /* ---- States ---- */

  button:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  /* ---- Icon slots ---- */

  ::slotted([slot='icon-start']),
  ::slotted([slot='icon-end']),
  .spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    overflow: clip;
  }

  /* ---- Loading ---- */

  .content {
    display: inline-flex;
    align-items: center;
    gap: inherit;
  }

  .spinner-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .spinner {
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* ---- Icon-only ---- */

  :host([icon-only]) button {
    padding: 0;
    aspect-ratio: 1;
  }
`
