import { css } from 'lit'

export const iconStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: inherit;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }

  /* ---- Sizes ---- */

  :host([size='sm']) {
    width: 16px;
    height: 16px;
  }

  :host([size='md']) {
    width: 20px;
    height: 20px;
  }

  :host([size='lg']) {
    width: 24px;
    height: 24px;
  }

  :host([size='xl']) {
    width: 32px;
    height: 32px;
  }

  /* ---- SVG ---- */

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }
`
