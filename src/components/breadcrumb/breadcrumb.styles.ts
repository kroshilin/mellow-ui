import { css } from 'lit'

export const breadcrumbStyles = css`
  :host {
    display: block;
  }

  nav {
    display: flex;
  }

  .breadcrumb-list {
    display: flex;
    align-items: center;
    gap: var(--mellow-space-1, 4px);
    list-style: none;
    margin: 0;
    padding: 0;
    font-family: var(--mellow-font-family-body, system-ui, sans-serif);
    font-size: var(--mellow-font-size-14, 14px);
  }
`

export const breadcrumbItemStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
  }

  .separator {
    color: var(--mellow-text-tertiary, #d1d0d0);
    margin: 0 var(--mellow-space-1, 4px);
    user-select: none;
  }

  a,
  .link {
    color: var(--mellow-text-secondary, #767676);
    text-decoration: none;
    font: inherit;
  }

  a:hover,
  .link:hover {
    color: var(--mellow-text-primary, #232222);
    text-decoration: underline;
  }

  :host([current]) a,
  :host([current]) .link {
    color: var(--mellow-text-primary, #232222);
    font-weight: 500;
    pointer-events: none;
  }
`
