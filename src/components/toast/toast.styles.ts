import { css } from 'lit'

export const toastStyles = css`
  :host {
    display: block;
    pointer-events: auto;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- Base ---- */

  .toast {
    display: flex;
    gap: var(--mellow-space-2, 8px);
    align-items: flex-start;
    padding: var(--mellow-space-3-5, 15px);
    border: var(--mellow-stroke-border, 1px) solid;
    border-radius: var(--mellow-radii-xl, 12px);
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-size: 16px;
    font-weight: var(--mellow-typography-font-weight-regular, 400);
    line-height: 22px;
    box-shadow: var(--mellow-shadows-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1));
    min-width: 280px;
    max-width: 600px;
  }

  /* ---- Variant: Info (default) ---- */

  :host([variant='info']) .toast,
  .toast {
    background: var(--mellow-colors-bg-secondary, #ede2d6);
    border-color: var(--mellow-colors-pearl-bush-300, #d3b69e);
    color: var(--mellow-colors-primary-shark, #232222);
  }

  /* ---- Variant: Accent ---- */

  :host([variant='accent']) .toast {
    background: var(--mellow-colors-orange-100, #f9e5d1);
    border-color: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: var(--mellow-colors-primary-shark, #232222);
  }

  /* ---- Variant: Danger ---- */

  :host([variant='danger']) .toast {
    background: rgba(246, 132, 115, 0.16);
    border-color: var(--mellow-colors-red-punch-600, #db4933);
    color: var(--mellow-colors-red-punch-600, #db4933);
  }

  /* ---- Variant: Warning ---- */

  :host([variant='warning']) .toast {
    background: rgba(255, 202, 27, 0.16);
    border-color: var(--mellow-colors-yellow-sea-600, #e27f00);
    color: var(--mellow-colors-yellow-sea-600, #e27f00);
  }

  /* ---- Variant: Success ---- */

  :host([variant='success']) .toast {
    background: rgba(94, 139, 127, 0.12);
    border-color: var(--mellow-colors-viridian-green-400, #5e8b7f);
    color: var(--mellow-colors-viridian-green-400, #5e8b7f);
  }

  /* ---- Info & Accent text stays primary ---- */

  :host([variant='info']) .message,
  :host([variant='accent']) .message,
  .message {
    color: var(--mellow-colors-primary-shark, #232222);
  }

  :host([variant='danger']) .message {
    color: var(--mellow-colors-red-punch-600, #db4933);
  }

  :host([variant='warning']) .message {
    color: var(--mellow-colors-yellow-sea-600, #e27f00);
  }

  :host([variant='success']) .message {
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

  /* ---- Message ---- */

  .message {
    flex: 1;
    min-width: 0;
    align-self: stretch;
    white-space: pre-wrap;
  }

  /* ---- Close button ---- */

  .close-btn {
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

  .close-btn:hover {
    opacity: 1;
  }

  .close-btn svg {
    width: 16px;
    height: 16px;
  }

  /* ---- Animations ---- */

  @keyframes slideIn {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  .toast.entering {
    animation: slideIn 200ms ease;
  }

  .toast.exiting {
    animation: fadeOut 200ms ease;
  }
`
