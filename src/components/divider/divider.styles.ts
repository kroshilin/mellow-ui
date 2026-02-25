import { css } from 'lit'

export const dividerStyles = css`
  :host {
    display: block;
  }

  :host([orientation='vertical']) {
    display: inline-block;
    height: 100%;
    width: auto;
  }

  .divider {
    background: var(--mellow-border-tertiary, #f5eddf);
  }

  /* ---- Orientation ---- */

  :host(:not([orientation='vertical'])) .divider {
    height: 1px;
    width: 100%;
  }

  :host([orientation='vertical']) .divider {
    width: 1px;
    height: 100%;
  }

  /* ---- Spacing ---- */

  :host([spacing='sm']:not([orientation='vertical'])) .divider {
    margin-top: 8px;
    margin-bottom: 8px;
  }

  :host([spacing='md']:not([orientation='vertical'])) .divider {
    margin-top: 16px;
    margin-bottom: 16px;
  }

  :host([spacing='lg']:not([orientation='vertical'])) .divider {
    margin-top: 24px;
    margin-bottom: 24px;
  }

  :host([spacing='sm'][orientation='vertical']) .divider {
    margin-left: 8px;
    margin-right: 8px;
  }

  :host([spacing='md'][orientation='vertical']) .divider {
    margin-left: 16px;
    margin-right: 16px;
  }

  :host([spacing='lg'][orientation='vertical']) .divider {
    margin-left: 24px;
    margin-right: 24px;
  }
`
