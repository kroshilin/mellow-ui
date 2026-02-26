import { css } from 'lit'

export const tabsStyles = css`
  :host {
    display: block;
  }

  .tablist {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-0, 0px);
    overflow: clip;
    background-color: var(--mellow-bg-fill-tabs-default, rgba(193, 148, 118, 0.2));
    border-radius: var(--mellow-radius-3-5, 14px);
  }

  :host([size='md']) .tablist {
    border-radius: var(--mellow-radius-3, 12px);
  }

  :host([size='sm']) .tablist {
    border-radius: var(--mellow-radius-2-5, 10px);
  }

  /* ---- Tab button base ---- */

  .tab {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--mellow-space-2, 8px);
    flex-shrink: 0;
    border: none;
    background: none;
    cursor: pointer;
    padding: 0 var(--mellow-space-6, 24px);
    height: 52px;
    border-radius: var(--mellow-radius-3-5, 14px);
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-18, 18px);
    line-height: var(--mellow-line-height-24, 24px);
    letter-spacing: 0;
    color: var(--mellow-text-primary, #232222);
    transition: background-color 150ms ease, color 150ms ease;
  }

  /* ---- Size: md (B2 42) ---- */

  :host([size='md']) .tab {
    height: 42px;
    padding: 0 var(--mellow-space-5, 20px);
    border-radius: var(--mellow-radius-3, 12px);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
  }

  /* ---- Size: sm (B3 32) ---- */

  :host([size='sm']) .tab {
    height: 32px;
    padding: 0 var(--mellow-space-3, 12px);
    border-radius: var(--mellow-radius-2-5, 10px);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
  }

  /* ---- Icon-only tab ---- */

  .tab.icon-only {
    padding: 0;
    width: 52px;
    aspect-ratio: 1;
  }

  :host([size='md']) .tab.icon-only {
    width: 42px;
  }

  :host([size='sm']) .tab.icon-only {
    width: 32px;
  }

  /* ---- States ---- */

  .tab:hover:not(:disabled):not(.selected) {
    background-color: var(--mellow-bg-fill-tabs-hovered, #e4d3c4);
  }

  .tab.selected {
    background-color: var(--mellow-bg-fill-tabs-selected, #f6d8ba);
    color: var(--mellow-text-brand, #ff6f23);
  }

  .tab:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .tab[disabled] {
    opacity: 0.48;
    cursor: not-allowed;
  }

  /* ---- Tab content layout ---- */

  .tab-label {
    flex-shrink: 0;
  }

  /* ---- Icon slots ---- */

  .tab-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: clip;
    width: 24px;
    height: 24px;
  }

  :host([size='md']) .tab-icon {
    width: 20px;
    height: 20px;
  }

  :host([size='sm']) .tab-icon {
    width: 16px;
    height: 16px;
  }

  /* ---- Counter badge ---- */

  .tab-counter {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    min-width: 26px;
    padding: var(--mellow-space-0-5, 2px) var(--mellow-space-2, 8px);
    border-radius: var(--mellow-radius-2-5, 10px);
    background-color: var(--mellow-pearl-bush-400-32, rgba(193, 148, 118, 0.32));
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    color: var(--mellow-text-primary, #232222);
    text-align: center;
  }

  .tab.selected .tab-counter {
    background-color: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: var(--mellow-text-inverse, #ffffff);
  }

  :host([size='md']) .tab-counter {
    min-width: 22px;
    padding: var(--mellow-space-0-5, 2px) var(--mellow-space-1-5, 6px);
    border-radius: var(--mellow-radius-2, 8px);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
  }

  :host([size='sm']) .tab-counter {
    min-width: 18px;
    padding: var(--mellow-space-0-5, 2px) var(--mellow-space-1, 4px);
    border-radius: var(--mellow-radius-1-5, 6px);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
  }

  /* ---- Settings spacer ---- */

  .settings-spacer {
    align-self: stretch;
    width: 8px;
    flex-shrink: 0;
  }

  /* ---- Hidden slot ---- */

  slot {
    display: none;
  }
`
