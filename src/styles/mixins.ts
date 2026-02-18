import { css } from 'lit'

export const focusRingStyles = css`
  :host(:focus-visible) {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #FF6F23);
    outline-offset: 2px;
  }
`

export const truncateStyles = css`
  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

export const srOnlyStyles = css`
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
`
