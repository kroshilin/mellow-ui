import { css } from 'lit'

export const linkStyles = css`
  :host {
    display: inline;
  }

  a {
    font-family: system-ui, sans-serif;
    font-size: inherit;
    line-height: inherit;
    text-decoration: underline;
    cursor: pointer;
    transition: color 150ms ease;
  }

  /* ---- Variants ---- */

  /* Default */
  :host([variant='default']) a,
  a {
    color: #ff6f23;
  }
  :host([variant='default']) a:hover,
  a:hover {
    color: #e55f17;
  }

  /* Subtle */
  :host([variant='subtle']) a {
    color: #767676;
  }
  :host([variant='subtle']) a:hover {
    color: #232222;
  }

  /* ---- Disabled ---- */

  :host([disabled]) a {
    color: #d1d0d0;
    cursor: not-allowed;
    pointer-events: none;
  }

  /* ---- External icon ---- */

  .external-icon {
    display: inline-flex;
    margin-left: 2px;
    width: 12px;
    height: 12px;
    vertical-align: middle;
  }
`
