import { css } from 'lit'

export const dropdownStyles = css`
  :host {
    display: inline-block;
    position: relative;
  }

  .trigger {
    display: inline-block;
  }

  /* ── Dropdown menu panel ── */

  .menu {
    position: absolute;
    z-index: 20;
    min-width: 104px;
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

    opacity: 0;
    pointer-events: none;
    transition: opacity 150ms ease;
  }

  .menu.open {
    opacity: 1;
    pointer-events: auto;
  }

  /* ── Placements ── */

  .menu.bottom-start {
    top: 100%;
    left: 0;
    margin-top: 4px;
  }

  .menu.bottom-end {
    top: 100%;
    right: 0;
    margin-top: 4px;
  }

  .menu.top-start {
    bottom: 100%;
    left: 0;
    margin-bottom: 4px;
  }

  .menu.top-end {
    bottom: 100%;
    right: 0;
    margin-bottom: 4px;
  }

  /* ── Search area ── */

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

  /* ── Action button slot ── */

  .button-cell {
    background: var(--mellow-bg-surface-primary, white);
    flex-shrink: 0;
    width: 100%;
    padding: 8px;
  }

  /* ── Items wrapper (scrollable) ── */

  .items {
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    flex: 1;
    min-height: 0;
  }
`
