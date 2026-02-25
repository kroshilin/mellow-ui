import { css } from 'lit'

export const skeletonStyles = css`
  :host {
    display: block;
  }

  :host([aria-busy='true']) {
    pointer-events: none;
  }

  .skeleton {
    background: var(--mellow-skeleton-bg, #f5eddf);
    position: relative;
    overflow: hidden;
  }

  .skeleton::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.4),
      transparent
    );
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  /* ---- Variants ---- */

  /* Text (default) */
  :host([variant='text']) .skeleton,
  .skeleton {
    height: 14px;
    border-radius: var(--mellow-radius-1, 4px);
    width: 100%;
  }

  /* Circular */
  :host([variant='circular']) .skeleton {
    border-radius: 50%;
    width: var(--mellow-skeleton-width, 40px);
    height: var(--mellow-skeleton-height, 40px);
  }

  /* Rectangular */
  :host([variant='rectangular']) .skeleton {
    border-radius: var(--mellow-radius-2, 8px);
    width: var(--mellow-skeleton-width, 100%);
    height: var(--mellow-skeleton-height, 100px);
  }

  /* ---- Multiple lines ---- */

  .skeleton + .skeleton {
    margin-top: var(--mellow-space-2, 8px);
  }
`
