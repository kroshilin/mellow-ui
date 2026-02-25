import { css } from 'lit'

export const spinnerStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .spinner {
    border-radius: 50%;
    border: 2px solid #f5eddf;
    border-top-color: var(--mellow-bg-brand, #ff6f23);
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* ---- Sizes ---- */

  :host([size='sm']) .spinner {
    width: 16px;
    height: 16px;
  }

  .spinner,
  :host([size='md']) .spinner {
    width: 24px;
    height: 24px;
  }

  :host([size='lg']) .spinner {
    width: 32px;
    height: 32px;
  }
`
