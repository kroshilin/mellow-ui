import { css } from 'lit'

export const paginationStyles = css`
  :host {
    display: inline-block;
  }

  nav {
    display: flex;
    align-items: center;
    height: var(--mellow-space-8, 32px);
    border-radius: var(--mellow-radius-1-5, 6px);
    overflow: clip;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
  }

  .page-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 6px var(--mellow-space-3, 12px);
    background: var(--mellow-bg-secondary, #ede2d6);
    border: none;
    cursor: pointer;
    font-family: inherit;
    font-size: var(--mellow-font-size-14, 14px);
    font-weight: var(--mellow-font-weight-regular, 400);
    line-height: var(--mellow-line-height-18, 18px);
    letter-spacing: 0;
    text-align: center;
    white-space: nowrap;
    color: var(--mellow-text-secondary, #8a8686);
    transition: background-color 150ms ease, color 150ms ease;
    flex-shrink: 0;
  }

  .page-item--nav {
    color: var(--mellow-text-primary, #232222);
  }

  .page-item--icon {
    padding: 6px var(--mellow-space-2, 8px);
  }

  .page-item--current {
    color: var(--mellow-text-primary, #232222);
  }

  .page-item--ellipsis {
    color: var(--mellow-text-secondary, #8a8686);
    cursor: default;
  }

  .page-item:hover:not(:disabled):not(.page-item--active):not(.page-item--ellipsis) {
    background: var(--mellow-bg-surface-secondary, #faf6f2);
  }

  .page-item--active {
    background: var(--mellow-bg-surface-brand-2, #f6d8ba);
    color: var(--mellow-text-brand, #ff6f23);
  }

  .page-item:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .page-item:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
    z-index: 1;
  }

  .chevron-icon {
    display: block;
    width: 16px;
    height: 16px;
    overflow: clip;
    flex-shrink: 0;
  }
`
