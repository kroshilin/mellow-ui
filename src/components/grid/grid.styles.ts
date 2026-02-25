import { css } from 'lit'

export const gridStyles = css`
  :host {
    display: grid;
    box-sizing: border-box;
  }

  /* ---- Gap ---- */

  :host([gap='none']) {
    gap: 0;
  }

  :host([gap='xs']) {
    gap: var(--mellow-space-1, 4px);
  }

  :host([gap='sm']) {
    gap: var(--mellow-space-2, 8px);
  }

  :host([gap='md']),
  :host(:not([gap])) {
    gap: var(--mellow-space-3, 12px);
  }

  :host([gap='lg']) {
    gap: var(--mellow-space-5, 20px);
  }

  :host([gap='xl']) {
    gap: var(--mellow-space-6, 24px);
  }

  /* ---- Align ---- */

  :host([align='start']) {
    align-items: start;
  }

  :host([align='center']) {
    align-items: center;
  }

  :host([align='end']) {
    align-items: end;
  }

  :host,
  :host([align='stretch']) {
    align-items: stretch;
  }
`
