import { css } from 'lit'

export const alertStyles = css`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- Base ---- */

  .alert {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    padding: 15px;
    border: 1px solid;
    border-radius: 12px;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
  }

  /* ---- Variant: Info (default) ---- */

  :host([variant='info']) .alert,
  .alert {
    background: var(--mellow-colors-bg-secondary, #ede2d6);
    border-color: var(--mellow-colors-pearl-bush-300, #d3b69e);
    color: var(--mellow-colors-primary-shark, #232222);
  }

  /* ---- Variant: Accent ---- */

  :host([variant='accent']) .alert {
    background: var(--mellow-colors-orange-100, #f9e5d1);
    border-color: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: var(--mellow-colors-primary-shark, #232222);
  }

  /* ---- Variant: Danger ---- */

  :host([variant='danger']) .alert {
    background: rgba(246, 132, 115, 0.16);
    border-color: var(--mellow-colors-red-punch-600, #db4933);
    color: var(--mellow-colors-red-punch-600, #db4933);
  }

  /* ---- Variant: Warning ---- */

  :host([variant='warning']) .alert {
    background: rgba(255, 202, 27, 0.16);
    border-color: var(--mellow-colors-yellow-sea-600, #e27f00);
    color: var(--mellow-colors-yellow-sea-600, #e27f00);
  }

  /* ---- Variant: Success ---- */

  :host([variant='success']) .alert {
    background: rgba(94, 139, 127, 0.12);
    border-color: var(--mellow-colors-viridian-green-400, #5e8b7f);
    color: var(--mellow-colors-viridian-green-400, #5e8b7f);
  }

  /* ---- Info & Accent text stays primary ---- */

  :host([variant='info']) .title,
  :host([variant='info']) .subtitle,
  :host([variant='accent']) .title,
  :host([variant='accent']) .subtitle,
  .title,
  .subtitle {
    color: var(--mellow-colors-primary-shark, #232222);
  }

  :host([variant='danger']) .title,
  :host([variant='danger']) .subtitle {
    color: var(--mellow-colors-red-punch-600, #db4933);
  }

  :host([variant='warning']) .title,
  :host([variant='warning']) .subtitle {
    color: var(--mellow-colors-yellow-sea-600, #e27f00);
  }

  :host([variant='success']) .title,
  :host([variant='success']) .subtitle {
    color: var(--mellow-colors-viridian-green-400, #5e8b7f);
  }

  /* ---- Icon ---- */

  .icon-frame {
    flex-shrink: 0;
    width: 20px;
    height: 22px;
    display: flex;
    align-items: center;
  }

  .icon-frame ::slotted(*),
  .icon-frame svg {
    width: 20px;
    height: 20px;
    color: inherit;
  }

  /* ---- Content ---- */

  .content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .title {
    font-size: 16px;
    font-weight: 500;
    line-height: 22px;
    margin: 0;
  }

  .subtitle {
    font-size: 14px;
    font-weight: 400;
    line-height: 18px;
    margin: 0;
  }

  /* ---- Dismiss button ---- */

  .dismiss-btn {
    flex-shrink: 0;
    width: 16px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: inherit;
    opacity: 0.7;
  }

  .dismiss-btn:hover {
    opacity: 1;
  }

  .dismiss-btn svg {
    width: 16px;
    height: 16px;
  }
`
