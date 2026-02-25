import { css } from 'lit'

export const progressStyles = css`
  :host {
    display: block;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-1, 4px);
  }

  .track {
    width: 100%;
    border-radius: var(--mellow-radius-1, 4px);
    background: var(--mellow-bg-secondary, #ede2d6);
    overflow: hidden;
  }

  .bar {
    height: 100%;
    border-radius: var(--mellow-radius-1, 4px);
    background: var(--mellow-border-primary, #d3b69e);
    transition: width 300ms ease;
  }

  /* ---- Sizes ---- */

  :host([size='sm']) .track {
    height: 4px;
  }

  .track,
  :host([size='md']) .track {
    height: 6px;
  }

  :host([size='lg']) .track {
    height: 8px;
  }

  /* ---- Label ---- */

  .label {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-secondary, #8a8686);
    display: flex;
    justify-content: space-between;
  }
`
