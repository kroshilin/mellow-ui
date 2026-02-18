import { css } from 'lit'

export const resetStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :host {
    display: inline-block;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\'l', system-ui, sans-serif);
  }

  :host([hidden]) {
    display: none !important;
  }
`
