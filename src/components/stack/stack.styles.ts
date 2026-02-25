import { css } from 'lit'

export const stackStyles = css`
  :host {
    display: flex;
    box-sizing: border-box;
  }

  /* ---- Direction ---- */

  :host,
  :host([direction='column']) {
    flex-direction: column;
  }

  :host([direction='row']) {
    flex-direction: row;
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
    align-items: flex-start;
  }

  :host([align='center']) {
    align-items: center;
  }

  :host([align='end']) {
    align-items: flex-end;
  }

  :host,
  :host([align='stretch']) {
    align-items: stretch;
  }

  /* ---- Justify ---- */

  :host,
  :host([justify='start']) {
    justify-content: flex-start;
  }

  :host([justify='center']) {
    justify-content: center;
  }

  :host([justify='end']) {
    justify-content: flex-end;
  }

  :host([justify='between']) {
    justify-content: space-between;
  }

  :host([justify='around']) {
    justify-content: space-around;
  }

  /* ---- Wrap ---- */

  :host([wrap]) {
    flex-wrap: wrap;
  }
`
