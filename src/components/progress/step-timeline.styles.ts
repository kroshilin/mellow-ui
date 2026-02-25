import { css } from 'lit'

export const stepTimelineStyles = css`
  :host {
    display: flex;
    gap: var(--mellow-space-2, 8px);
    align-items: flex-start;
  }

  /* ---- Divider column ---- */

  .divider {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-0, 0px);
    align-items: center;
    align-self: stretch;
    flex-shrink: 0;
  }

  /* Horizontal variant: dot is top-aligned */
  :host([direction='horizontal']) .divider {
    padding-top: var(--mellow-space-2, 8px);
    padding-right: var(--mellow-space-0, 0px);
  }

  /* Vertical variant: dot is centered, with connector lines */
  :host([direction='vertical']) .divider {
    padding-right: var(--mellow-space-1-5, 6px);
    width: 12px;
    justify-content: center;
  }

  :host([direction='vertical'][position='first']) .divider {
    padding-top: var(--mellow-space-2, 8px);
  }

  :host([direction='vertical'][position='middle']) .divider,
  :host([direction='vertical'][position='last']) .divider {
    padding-top: var(--mellow-space-0, 0px);
  }

  /* ---- Dot ---- */

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--mellow-text-primary, #232222);
  }

  /* ---- Connector lines (vertical only) ---- */

  .connector-before,
  .connector-after {
    display: none;
  }

  :host([direction='vertical']) .connector-before,
  :host([direction='vertical']) .connector-after {
    display: block;
    width: 1px;
    min-height: 1px;
    min-width: 1px;
    background: var(--mellow-border-secondary, #ead8be);
  }

  /* First: no top connector, bottom connector grows */
  :host([direction='vertical'][position='first']) .connector-before {
    display: none;
  }

  :host([direction='vertical'][position='first']) .connector-after {
    flex: 1 0 0;
  }

  /* Middle: both connectors */
  :host([direction='vertical'][position='middle']) .connector-before {
    height: 8px;
    flex-shrink: 0;
  }

  :host([direction='vertical'][position='middle']) .connector-after {
    flex: 1 0 0;
  }

  /* Last: top connector only, no bottom */
  :host([direction='vertical'][position='last']) .connector-before {
    height: 8px;
    flex-shrink: 0;
  }

  :host([direction='vertical'][position='last']) .connector-after {
    display: none;
  }

  /* Horizontal: no connectors */
  :host([direction='horizontal']) .connector-before,
  :host([direction='horizontal']) .connector-after {
    display: none;
  }

  /* ---- Text ---- */

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-0-5, 2px);
    align-items: flex-start;
    padding-bottom: var(--mellow-space-3, 12px);
    flex-shrink: 0;
  }

  .title {
    margin: 0;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    letter-spacing: 0;
    color: var(--mellow-text-primary, #232222);
  }

  .subtitle {
    margin: 0;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    letter-spacing: 0;
    color: var(--mellow-text-secondary, #8a8686);
  }
`
