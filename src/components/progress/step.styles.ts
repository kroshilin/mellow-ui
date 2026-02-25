import { css } from 'lit'

export const stepStyles = css`
  :host {
    display: flex;
    gap: var(--mellow-space-2, 8px);
    align-items: flex-start;
  }

  /* ---- Line ---- */

  .line {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex-shrink: 0;
  }

  :host([size='desktop']) .line {
    padding-top: 10px;
    padding-bottom: 10px;
    width: 40px;
  }

  :host([size='mobile']) .line {
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .line-bar {
    height: 2px;
    border-radius: var(--mellow-radius-full, 9999px);
    width: 100%;
  }

  :host([size='mobile']) .line-bar {
    width: 20px;
    transform: rotate(-72deg);
  }

  :host([state='completed']) .line-bar {
    background: var(--mellow-border-success, #5e8b7f);
  }

  :host([state='current']) .line-bar {
    background: var(--mellow-icon-warning, #e27f00);
  }

  :host([state='further']) .line-bar {
    background: var(--mellow-icon-tertiary, #d1d0d0);
  }

  /* ---- Icon ---- */

  .icon-frame {
    display: flex;
    align-items: flex-start;
    padding-top: 1px;
    padding-bottom: 1px;
    flex-shrink: 0;
  }

  :host([size='mobile']) .icon-frame {
    height: 22px;
    align-items: center;
    padding: 0;
  }

  .icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: clip;
  }

  ::slotted([slot='icon']) {
    width: 20px;
    height: 20px;
  }

  /* ---- Default badge-check icons (inline SVG) ---- */

  .icon svg {
    width: 20px;
    height: 20px;
  }

  /* ---- Text ---- */

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-0-5, 2px);
    align-items: flex-start;
    flex-shrink: 0;
  }

  .title {
    margin: 0;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
    letter-spacing: 0;
  }

  :host([state='completed']) .title {
    color: var(--mellow-text-success, #5e8b7f);
  }

  :host([state='current']) .title {
    color: var(--mellow-text-warning, #e27f00);
  }

  :host([state='further']) .title {
    color: var(--mellow-text-secondary, #8a8686);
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
