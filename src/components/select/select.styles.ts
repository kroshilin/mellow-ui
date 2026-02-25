import { css } from 'lit'

export const selectStyles = css`
  :host {
    display: block;
    position: relative;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-2, 8px);
  }

  /* ── Label ── */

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

  /* ── Trigger ── */

  .trigger {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-2, 8px);
    height: 32px;
    padding: 1px 11px;
    border-radius: var(--mellow-radius-2, 8px);
    border: var(--mellow-stroke-border, 1px) solid var(--mellow-border-input, white);
    background: var(--mellow-bg-surface-primary, white);
    cursor: pointer;
    transition: border-color 150ms ease;
    outline: none;
  }

  .trigger:hover {
    border-color: var(--mellow-border-secondary, #ead8be);
  }

  .trigger:focus-visible {
    border-color: var(--mellow-border-brand, #ff6f23);
  }

  .trigger.open {
    border-color: var(--mellow-border-brand, #ff6f23);
  }

  :host([error]) .trigger {
    border-color: var(--mellow-border-danger, #db4933);
    background: var(--mellow-bg-surface-danger, rgba(246, 132, 115, 0.16));
  }

  :host([disabled]) .trigger {
    border-color: var(--mellow-border-tertiary, #f5eddf);
    background: var(--mellow-bg-surface-tertiary, #f5eddf);
    cursor: not-allowed;
  }

  /* ── Display text ── */

  .display-text {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
  }

  .display-text.placeholder {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  /* ── Chevron ── */

  .chevron {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--mellow-text-secondary, #767676);
    transition: transform 150ms ease;
  }

  .chevron.open {
    transform: rotate(180deg);
  }

  /* ── Dropdown panel ── */

  .dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 10;
    margin-top: 4px;

    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-0, 0px);
    overflow: clip;
    padding: 1px;

    border-radius: var(--mellow-radius-2, 8px);
    border: var(--mellow-stroke-border, 1px) solid var(--mellow-border-secondary, #ead8be);
    background: var(--mellow-bg-primary, #f8f2e9);
    box-shadow:
      0px 10px 15px -3px rgba(35, 34, 34, 0.1),
      0px 4px 6px 0px rgba(35, 34, 34, 0.05);
    max-height: 320px;
  }

  /* ── Search row inside select dropdown ── */

  .search-row {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-3, 12px);
    height: 48px;
    padding: 0 var(--mellow-space-3-5, 14px);
    background: var(--mellow-bg-surface-primary, white);
    position: relative;
    flex-shrink: 0;
  }

  .search-icon {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: var(--mellow-icon-secondary, #8a8686);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .search-input {
    flex: 1;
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

  .search-input::placeholder {
    color: var(--mellow-text-tertiary, #d1d0d0);
  }

  .search-divider {
    position: absolute;
    bottom: 0;
    left: 14px;
    right: 14px;
    height: 1px;
    background: var(--mellow-border-secondary, #ead8be);
  }

  /* ── Scrollable option items ── */

  .options-list {
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    flex: 1;
    min-height: 0;
  }

  /* ── Option items ── */

  .option-item {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-3, 12px);
    height: 48px;
    padding: 0 var(--mellow-space-3-5, 14px);
    flex-shrink: 0;
    background: var(--mellow-bg-surface-primary, white);

    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);

    cursor: pointer;
    transition: background-color 100ms ease;
  }

  .option-item:hover,
  .option-item.highlighted {
    background: var(--mellow-bg-surface-secondary, #faf6f2);
  }

  .option-item.selected {
    background: var(--mellow-bg-surface-brand, #fcf2e8);
  }

  .option-item.disabled {
    color: var(--mellow-text-tertiary, #d1d0d0);
    cursor: not-allowed;
  }

  .option-item.disabled:hover {
    background: var(--mellow-bg-surface-primary, white);
  }

  .option-text {
    flex: 1 0 0;
    min-width: 0;
    min-height: 1px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }

  /* ── Helper / Error text ── */

  .helper {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-secondary, #767676);
  }

  :host([error]) .helper {
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* ── Hidden slot for slotted options ── */

  .hidden-slot {
    display: none;
  }
`
