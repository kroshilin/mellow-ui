import { css } from 'lit'

export const switchStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    gap: var(--mellow-space-2, 8px);
    cursor: pointer;
    user-select: none;
    outline: none;
  }

  :host(:focus-visible) .track {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.48;
  }

  /* Track — size lg (default): 44x24 */
  .track {
    position: relative;
    flex-shrink: 0;
    overflow: clip;
    background: var(--mellow-bg-fill-control-default, rgba(193, 148, 118, 0.24));
    transition: background-color 150ms ease;
    width: 44px;
    height: 24px;
    border-radius: var(--mellow-radius-3, 12px);
  }

  :host([size='md']) .track {
    width: 36px;
    height: 20px;
    border-radius: 10px;
  }

  :host(:hover:not([disabled])) .track {
    background: var(--mellow-bg-fill-control-default-hovered, #e4d3c4);
  }

  .track.checked {
    background: var(--mellow-bg-fill-control-active, #ff6f23);
  }

  :host(:hover:not([disabled])) .track.checked {
    background: var(--mellow-bg-fill-control-active-hovered, #f04706);
  }

  /* Thumb */
  .thumb {
    position: absolute;
    width: 16px;
    height: 16px;
    border-radius: 10px;
    background: var(--mellow-bg-fill-control-indicator, white);
    transition: transform 150ms ease;
    top: 4px;
    left: 4px;
  }

  :host([size='md']) .thumb {
    border-radius: var(--mellow-radius-2, 8px);
    top: 2px;
    left: 2px;
  }

  /* Checked position: move thumb to right */
  .track.checked .thumb {
    transform: translateX(20px);
  }

  :host([size='md']) .track.checked .thumb {
    transform: translateX(16px);
  }

  /* Label */
  .label-text {
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-18, 18px);
    line-height: var(--mellow-line-height-24, 24px);
    color: var(--mellow-text-primary, #232222);
  }

  :host([size='md']) .label-text {
    font-size: var(--mellow-font-size-16, 16px);
    line-height: var(--mellow-line-height-22, 22px);
  }

  :host([disabled]) .label-text {
    color: var(--mellow-text-secondary, #8a8686);
  }
`
