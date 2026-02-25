import { css } from 'lit'

export const radioStyles = css`
  :host {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--mellow-space-2, 8px);
    cursor: pointer;
    user-select: none;
    outline: none;
  }

  :host(:focus-visible) .radio-circle {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.48;
  }

  /* Visual radio circle */
  .radio-circle {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--mellow-bg-fill-control-default, rgba(193, 148, 118, 0.24));
    overflow: clip;
    transition: background-color 150ms ease;
  }

  :host(:hover:not([disabled])) .radio-circle {
    background: var(--mellow-bg-fill-control-default-hovered, #e4d3c4);
  }

  .radio-circle.checked {
    background: var(--mellow-bg-fill-control-active, #ff6f23);
  }

  :host(:hover:not([disabled])) .radio-circle.checked {
    background: var(--mellow-bg-fill-control-active-hovered, #f04706);
  }

  /* Size: lg (24px) — default */
  .radio-circle {
    width: 24px;
    height: 24px;
  }

  :host([size='md']) .radio-circle {
    width: 20px;
    height: 20px;
  }

  :host([size='sm']) .radio-circle {
    width: 16px;
    height: 16px;
  }

  /* Inner dot */
  .radio-dot {
    border-radius: 50%;
    background: var(--mellow-bg-fill-control-indicator, white);
  }

  .radio-dot {
    width: 12px;
    height: 12px;
  }

  :host([size='md']) .radio-dot {
    width: 10px;
    height: 10px;
  }

  :host([size='sm']) .radio-dot {
    width: 8px;
    height: 8px;
  }

  /* Label */
  .label-text {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-18, 18px);
    line-height: var(--mellow-line-height-24, 24px);
    color: var(--mellow-text-primary, #232222);
  }

  :host([size='md']) .label-text {
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
  }

  :host([size='sm']) .label-text {
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
  }

  :host([disabled]) .label-text {
    color: var(--mellow-text-secondary, #8a8686);
  }
`

export const radioGroupStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-2, 8px);
    outline: none;
  }
`
