import { css } from 'lit'

export const checkboxStyles = css`
  :host {
    display: inline-flex;
    align-items: flex-start;
    gap: var(--mellow-space-2, 8px);
    cursor: pointer;
    user-select: none;
    outline: none;
  }

  :host(:focus-visible) .box {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.48;
  }

  /* Visual checkbox box */
  .box {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 4px;
    background: var(--mellow-bg-fill-control-default, rgba(193, 148, 118, 0.24));
    overflow: clip;
    transition: background-color 150ms ease;
  }

  :host(:hover:not([disabled])) .box {
    background: var(--mellow-bg-fill-control-default-hovered, #e4d3c4);
  }

  .box.checked,
  .box.indeterminate {
    background: var(--mellow-bg-fill-control-active, #ff6f23);
  }

  :host(:hover:not([disabled])) .box.checked,
  :host(:hover:not([disabled])) .box.indeterminate {
    background: var(--mellow-bg-fill-control-active-hovered, #f04706);
  }

  /* Size: lg (24px) — default */
  .box {
    width: 24px;
    height: 24px;
  }

  :host([size='md']) .box {
    width: 20px;
    height: 20px;
  }

  :host([size='sm']) .box {
    width: 16px;
    height: 16px;
    border-radius: 2px;
  }

  /* Icons inside the box */
  .check-icon,
  .indeterminate-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }

  .check-icon svg,
  .indeterminate-icon svg {
    width: 16px;
    height: 16px;
  }

  :host([size='md']) .check-icon svg,
  :host([size='md']) .indeterminate-icon svg {
    width: 14px;
    height: 14px;
  }

  :host([size='sm']) .check-icon svg,
  :host([size='sm']) .indeterminate-icon svg {
    width: 12px;
    height: 12px;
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
