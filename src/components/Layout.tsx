import { Link } from 'react-router-dom';
import { my } from '../i18n/strings';
import { useOnline } from '../hooks/useOnline';
import type { ReactNode } from 'react';

export function Layout({
  title,
  backTo,
  children,
  actions,
}: {
  title: ReactNode;
  backTo?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const online = useOnline();

  return (
    <div className="layout">
      <header className="layout-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {backTo ? (
            <Link to={backTo} className="btn btn-ghost btn-small">
              ← {my.back}
            </Link>
          ) : null}
          <h1>{title}</h1>
        </div>
        {actions}
      </header>
      {!online ? <div className="offline-banner">{my.offline}</div> : null}
      <main className="layout-main">{children}</main>
      <footer className="footer-note">
        <Link to="/disclaimer">{my.openDisclaimer}</Link>
        {' · '}
        <span>
          {my.version} 0.1.0
        </span>
      </footer>
    </div>
  );
}
