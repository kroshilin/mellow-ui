import { css } from 'lit'

export const avatarStyles = css`
  :host {
    display: inline-flex;
  }

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    overflow: hidden;
    background: var(--mellow-avatar-bg, #f5eddf);
    color: var(--mellow-avatar-color, #5c5c5c);
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-weight: 500;
  }

  /* ---- Sizes ---- */

  :host([size='sm']) .avatar {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }

  .avatar,
  :host([size='md']) .avatar {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }

  :host([size='lg']) .avatar {
    width: 56px;
    height: 56px;
    font-size: 20px;
  }

  /* ---- Image ---- */

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ---- Initials ---- */

  .initials {
    text-transform: uppercase;
  }

  /* ---- Fallback icon ---- */

  .fallback-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60%;
    height: 60%;
  }
`
