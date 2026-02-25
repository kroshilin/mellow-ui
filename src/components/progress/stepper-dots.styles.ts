import { css } from 'lit'

export const stepperDotsStyles = css`
  :host {
    display: flex;
    gap: var(--mellow-space-1, 4px);
    height: 6px;
    align-items: center;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: var(--mellow-radius-1, 4px);
    flex-shrink: 0;
    transition: background-color 300ms ease;
  }

  .dot[data-filled] {
    background: var(--mellow-border-primary, #d3b69e);
  }

  .dot:not([data-filled]) {
    background: var(--mellow-bg-secondary, #ede2d6);
  }
`
