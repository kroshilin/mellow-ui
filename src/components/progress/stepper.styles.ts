import { css } from 'lit'

export const stepperStyles = css`
  :host {
    display: flex;
    gap: var(--mellow-space-1-5, 6px);
    height: 6px;
    align-items: center;
    width: 100%;
  }

  .segment {
    flex: 1 0 0;
    height: 6px;
    min-height: 1px;
    min-width: 1px;
    border-radius: var(--mellow-radius-1, 4px);
    transition: background-color 300ms ease;
  }

  .segment[data-filled] {
    background: var(--mellow-border-primary, #d3b69e);
  }

  .segment:not([data-filled]) {
    background: var(--mellow-bg-secondary, #ede2d6);
  }
`
