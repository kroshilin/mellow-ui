import { css } from 'lit'

export const datepickerStyles = css`
  :host {
    display: inline-block;
    font-family: var(--mellow-typography-font-family-body, 'Suisse Int\\'l', system-ui, sans-serif);
  }

  :host([disabled]) {
    opacity: 0.48;
    pointer-events: none;
  }

  /* ---- Container ---- */

  .datepicker {
    display: inline-flex;
    background: #ffffff;
    border: 1px solid var(--mellow-colors-secondary-latte, #ead8be);
    border-radius: var(--mellow-radius-3, 12px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    user-select: none;
  }

  /* ---- Presets sidebar ---- */

  .presets {
    display: flex;
    flex-direction: column;
    gap: var(--mellow-space-1, 4px);
    padding: var(--mellow-space-4, 16px);
    border-right: 1px solid var(--mellow-colors-secondary-latte, #ead8be);
    min-width: 140px;
  }

  .preset-btn {
    display: block;
    width: 100%;
    padding: var(--mellow-space-2, 8px) var(--mellow-space-3, 12px);
    border: none;
    border-radius: var(--mellow-radius-1-5, 6px);
    background: transparent;
    color: var(--mellow-text-primary, #232222);
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    font-family: inherit;
    text-align: left;
    cursor: pointer;
    white-space: nowrap;
  }

  .preset-btn:hover {
    background: var(--mellow-colors-bg-hover, #faf6f2);
  }

  .preset-btn.active {
    background: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: #ffffff;
  }

  /* ---- Calendar panel ---- */

  .calendar {
    display: flex;
    flex-direction: column;
    padding: var(--mellow-space-4, 16px);
    min-width: 280px;
  }

  /* ---- Header ---- */

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--mellow-space-3, 12px);
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-1, 4px);
  }

  .header-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: var(--mellow-radius-1-5, 6px);
    background: transparent;
    color: var(--mellow-text-primary, #232222);
    cursor: pointer;
    padding: 0;
  }

  .header-btn:hover {
    background: var(--mellow-colors-bg-hover, #faf6f2);
  }

  .header-btn:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .header-label {
    border: none;
    background: transparent;
    font-size: var(--mellow-font-size-16, 16px);
    font-weight: var(--mellow-font-weight-medium, 500);
    line-height: var(--mellow-line-height-22, 22px);
    color: var(--mellow-text-primary, #232222);
    font-family: inherit;
    cursor: pointer;
    padding: var(--mellow-space-1, 4px) var(--mellow-space-2, 8px);
    border-radius: var(--mellow-radius-1-5, 6px);
  }

  .header-label:hover {
    background: var(--mellow-colors-bg-hover, #faf6f2);
  }

  .header-label:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  /* ---- Days view ---- */

  .weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    margin-bottom: var(--mellow-space-1, 4px);
  }

  .weekday {
    font-size: 12px;
    line-height: 16px;
    color: var(--mellow-text-secondary, #767676);
    padding: var(--mellow-space-1, 4px) 0;
  }

  .days-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
  }

  .day-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    height: 36px;
    border: none;
    background: transparent;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
    font-family: inherit;
    cursor: pointer;
    padding: 0;
  }

  .day-cell:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
    border-radius: 50%;
    z-index: 2;
  }

  .day-cell.other-month {
    color: #d1d0d0;
  }

  .day-cell.disabled {
    color: #d1d0d0;
    cursor: not-allowed;
    pointer-events: none;
  }

  .day-cell.today:not(.selected) .day-number {
    font-weight: var(--mellow-font-weight-medium, 500);
    text-decoration: underline;
    text-decoration-color: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    text-underline-offset: 2px;
  }

  .day-cell:hover:not(.disabled):not(.selected) .day-number {
    background: var(--mellow-colors-bg-hover, #faf6f2);
    border-radius: 50%;
  }

  .day-number {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    position: relative;
    z-index: 1;
  }

  /* ---- Selection ---- */

  .day-cell.selected .day-number {
    background: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: #ffffff;
  }

  .day-cell.in-range {
    background: #fcf2e8;
  }

  .day-cell.range-start {
    background: linear-gradient(to right, transparent 50%, #fcf2e8 50%);
  }

  .day-cell.range-end {
    background: linear-gradient(to left, transparent 50%, #fcf2e8 50%);
  }

  .day-cell.range-start.range-end {
    background: transparent;
  }

  /* ---- Months view ---- */

  .months-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--mellow-space-2, 8px);
  }

  .month-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    border: none;
    border-radius: var(--mellow-radius-2, 8px);
    background: transparent;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
    font-family: inherit;
    cursor: pointer;
    padding: 0;
  }

  .month-cell:hover {
    background: var(--mellow-colors-bg-hover, #faf6f2);
  }

  .month-cell:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .month-cell.selected {
    background: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: #ffffff;
  }

  .month-cell.disabled {
    color: #d1d0d0;
    cursor: not-allowed;
    pointer-events: none;
  }

  /* ---- Years view ---- */

  .years-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--mellow-space-2, 8px);
  }

  .year-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    border: none;
    border-radius: var(--mellow-radius-2, 8px);
    background: transparent;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-text-primary, #232222);
    font-family: inherit;
    cursor: pointer;
    padding: 0;
  }

  .year-cell:hover {
    background: var(--mellow-colors-bg-hover, #faf6f2);
  }

  .year-cell:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .year-cell.selected {
    background: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: #ffffff;
  }

  .year-cell.disabled {
    color: #d1d0d0;
    cursor: not-allowed;
    pointer-events: none;
  }

  /* ---- Footer ---- */

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: var(--mellow-space-3, 12px);
    padding-top: var(--mellow-space-3, 12px);
    border-top: 1px solid var(--mellow-colors-secondary-latte, #ead8be);
  }

  .today-link {
    border: none;
    background: transparent;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    color: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    font-family: inherit;
    cursor: pointer;
    padding: var(--mellow-space-1, 4px) var(--mellow-space-2, 8px);
    border-radius: var(--mellow-radius-1-5, 6px);
  }

  .today-link:hover {
    background: rgba(255, 111, 35, 0.08);
  }

  .today-link:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: -2px;
  }

  .save-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    padding: 0 var(--mellow-space-4, 16px);
    border: none;
    border-radius: var(--mellow-radius-1-5, 6px);
    background: var(--mellow-colors-primary-mellow-orange, #ff6f23);
    color: #ffffff;
    font-size: var(--mellow-font-size-14, 14px);
    line-height: var(--mellow-line-height-18, 18px);
    font-weight: var(--mellow-font-weight-medium, 500);
    font-family: inherit;
    cursor: pointer;
  }

  .save-btn:hover {
    background: var(--mellow-button-brand-hovered, #f04706);
  }

  .save-btn:focus-visible {
    outline: 2px solid var(--mellow-colors-primary-mellow-orange, #ff6f23);
    outline-offset: 2px;
  }

  .save-btn:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }
`
