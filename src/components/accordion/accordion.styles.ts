import { css } from 'lit'

export const accordionStyles = css`
  :host {
    display: block;
    border: 1px solid #f5eddf;
    border-radius: 8px;
    overflow: hidden;
  }
`

export const accordionItemStyles = css`
  :host {
    display: block;
    border-bottom: 1px solid #f5eddf;
  }

  :host(:last-child) {
    border-bottom: none;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 12px 16px;
    background: none;
    border: none;
    cursor: pointer;
    font-family: system-ui, sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #232222;
    text-align: left;
  }

  .header:hover {
    background: #faf5ed;
  }

  :host([disabled]) .header {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .chevron {
    width: 16px;
    height: 16px;
    color: #767676;
    transition: transform 200ms ease;
  }

  :host([open]) .chevron {
    transform: rotate(180deg);
  }

  .content {
    padding: 0 16px 12px;
    font-size: 14px;
    line-height: 20px;
    color: #232222;
  }

  .content-wrapper {
    overflow: hidden;
    max-height: 0;
    transition: max-height 200ms ease;
  }

  :host([open]) .content-wrapper {
    max-height: 500px;
  }
`
