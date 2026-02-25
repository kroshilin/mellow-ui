import { css } from 'lit'

export const formFieldStyles = css`
  :host {
    display: block;
  }

  .wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-1, 4px);
  }

  /* Label */
  .label {
    display: flex;
    align-items: baseline;
    gap: var(--mellow-space-1, 4px);
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
  }

  :host([error]) .label {
    color: var(--mellow-text-danger-600, #db4933);
  }

  .required-indicator {
    color: var(--mellow-text-danger-600, #db4933);
    font-weight: var(--mellow-font-weight-regular, 400);
  }

  /* Hint text */
  .hint {
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-secondary, #767676);
  }

  /* Error text */
  .error {
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    color: var(--mellow-text-danger-600, #db4933);
  }

  /* Content slot */
  .content {
    display: flex;
    flex-direction: column;
  }
`
