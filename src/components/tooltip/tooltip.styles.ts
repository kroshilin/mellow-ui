import { css } from 'lit'

export const tooltipStyles = css`
  :host {
    display: inline-block;
    position: relative;
  }

  .tooltip {
    position: absolute;
    z-index: 20;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 200px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 150ms ease;
  }

  .tooltip.visible {
    opacity: 1;
  }

  /* ---- Tooltip body ---- */

  .tooltip__body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: var(--mellow-space-2, 8px) var(--mellow-space-3, 12px);
    border-radius: var(--mellow-radius-1-5, 6px);
    background: var(--mellow-colors-bg-inverse, #232222);
    width: 100%;
  }

  :host([subtitle]) .tooltip__body {
    align-items: flex-start;
    gap: 6px;
    padding-top: var(--mellow-space-2, 8px);
    padding-bottom: 10px;
  }

  :host(:not([subtitle])) .tooltip__body {
    align-items: center;
    text-align: center;
  }

  /* ---- Title ---- */

  .tooltip__title {
    margin: 0;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    letter-spacing: 0;
    color: var(--mellow-text-inverse, #ffffff);
    white-space: nowrap;
  }

  :host([subtitle]) .tooltip__title {
    white-space: normal;
  }

  /* ---- Subtitle ---- */

  .tooltip__subtitle {
    margin: 0;
    font-family: var(--mellow-typography-font-family-caption, 'Suisse Int\\'l', system-ui, sans-serif);
    font-weight: var(--mellow-font-weight-regular, 400);
    font-size: var(--mellow-font-size-12, 12px);
    line-height: var(--mellow-line-height-14, 14px);
    letter-spacing: 0;
    color: var(--mellow-text-secondary, #8a8686);
    white-space: pre-wrap;
    width: 100%;
  }

  /* ---- Arrow ---- */

  .tooltip__arrow {
    display: block;
    width: 0;
    height: 0;
    flex-shrink: 0;
  }

  /* ---- Placement: top (arrow below body, pointing down) ---- */

  .tooltip.top {
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 0;
    flex-direction: column;
  }

  .tooltip.top .tooltip__arrow {
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid var(--mellow-colors-bg-inverse, #232222);
  }

  /* ---- Placement: bottom (arrow above body, pointing up) ---- */

  .tooltip.bottom {
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 0;
    flex-direction: column;
  }

  .tooltip.bottom .tooltip__arrow {
    order: -1;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid var(--mellow-colors-bg-inverse, #232222);
  }

  /* ---- Placement: left (arrow to right of body, pointing right) ---- */

  .tooltip.left {
    right: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-right: 0;
    flex-direction: row;
  }

  .tooltip.left .tooltip__arrow {
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-left: 8px solid var(--mellow-colors-bg-inverse, #232222);
  }

  /* ---- Placement: right (arrow to left of body, pointing left) ---- */

  .tooltip.right {
    left: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-left: 0;
    flex-direction: row;
  }

  .tooltip.right .tooltip__arrow {
    order: -1;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-right: 8px solid var(--mellow-colors-bg-inverse, #232222);
  }
`
