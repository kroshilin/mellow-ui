import { css } from 'lit'

export const dialogStyles = css`
  :host {
    display: contents;
  }

  dialog {
    padding: 0;
    border: none;
    border-radius: 12px;
    background: white;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    max-height: 85vh;
    overflow: auto;
    font-family: system-ui, sans-serif;
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.4);
  }

  /* ---- Sizes ---- */

  :host([size='sm']) dialog {
    max-width: 400px;
  }

  dialog,
  :host([size='md']) dialog {
    max-width: 560px;
  }

  :host([size='lg']) dialog {
    max-width: 720px;
  }

  :host([size='full']) dialog {
    max-width: 90vw;
    max-height: 90vh;
  }

  /* ---- Sections ---- */

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    border-bottom: 1px solid #f5eddf;
    font-weight: 500;
    font-size: 18px;
  }

  .body {
    padding: 24px;
  }

  .footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 16px 24px;
    border-top: 1px solid #f5eddf;
  }

  .close-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: #767676;
  }

  .close-btn:hover {
    color: #232222;
  }
`
