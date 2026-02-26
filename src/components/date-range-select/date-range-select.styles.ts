import { css } from 'lit'

export const dateRangeSelectStyles = css`
  :host {
    display: block;
  }

  /* ---- Wrapper ---- */

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-2, 8px);
    align-items: flex-start;
    position: relative;
  }

  /* ---- Label ---- */

  .label {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-secondary, #767676);
  }

  :host([error]) .label {
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* ---- Select trigger ---- */

  .select {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-3, 12px);
    width: 100%;
    height: 52px;
    padding: 0 var(--mellow-space-3-5, 15px);
    background-color: var(--mellow-bg-surface-primary, white);
    border: var(--mellow-stroke-border, 1px) solid var(--mellow-border-input, white);
    border-radius: var(--mellow-radius-2, 8px);
    cursor: pointer;
    box-sizing: border-box;
    transition: border-color 150ms ease, background-color 150ms ease;
  }

  .select:hover:not(.disabled):not(.error) {
    border-color: var(--mellow-border-primary, #d1c5b4);
  }

  .select.open:not(.error) {
    border-color: var(--mellow-border-brand, #ff6f23);
  }

  .select.error {
    background-color: var(--mellow-bg-surface-danger, rgba(246, 132, 115, 0.16));
    border-color: var(--mellow-border-danger, #db4933);
  }

  .select.disabled {
    background-color: var(--mellow-bg-surface-tertiary, #f5eddf);
    border-color: var(--mellow-border-tertiary, #f5eddf);
    cursor: not-allowed;
  }

  .select:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  /* ---- Value text ---- */

  .value {
    flex: 1 0 0;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    color: var(--mellow-text-primary, #232222);
  }

  .value.placeholder {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  .select.error .value.placeholder {
    color: var(--mellow-text-danger-300, #fbb1a6);
  }

  .select.disabled .value {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  /* ---- Calendar icon ---- */

  .calendar-icon {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--mellow-text-secondary, #767676);
  }

  .calendar-icon svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* ---- Chips group ---- */

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
  }

  /* ---- Chip ---- */

  .chip {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    padding: 0 var(--mellow-space-3, 12px);
    border: none;
    border-radius: var(--mellow-radius-3, 12px);
    background-color: var(--mellow-bg-fill-chips-default, rgba(228, 211, 196, 0.64));
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 150ms ease;
  }

  .chip:hover {
    background-color: var(--mellow-bg-fill-chips-hovered, #d1c5b4);
  }

  .chip.active {
    background-color: var(--mellow-bg-fill-chips-pressed, rgba(255, 111, 35, 0.08));
  }

  .chip:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  /* ---- Helper / Error text ---- */

  .helper {
    font-family: var(--mellow-typography-font-family-caption, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-secondary, #767676);
    width: 100%;
  }

  .helper.error {
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* ---- Datepicker dropdown ---- */

  .dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 10;
    margin-top: var(--mellow-space-1, 4px);
  }
`
