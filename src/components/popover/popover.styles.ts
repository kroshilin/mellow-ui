import { css } from 'lit'

export const popoverStyles = css`
  :host {
    display: inline-block;
    position: relative;
  }

  .popover-content {
    position: absolute;
    z-index: 20;
    padding: 12px 16px;
    border-radius: 8px;
    background: #ffffff;
    border: 1px solid #f5eddf;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    font-family: system-ui, sans-serif;
    font-size: 14px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 150ms ease;
  }

  .popover-content.open {
    opacity: 1;
    pointer-events: auto;
  }

  /* ---- Placements ---- */

  .popover-content.top {
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 8px;
  }

  .popover-content.bottom {
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 8px;
  }

  .popover-content.left {
    right: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-right: 8px;
  }

  .popover-content.right {
    left: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-left: 8px;
  }
`
