'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  List,
  LayoutTemplate,
  Menu,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import Brand from '@/components/Brand';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/lists', label: 'My Lists', icon: List, match: '/dashboard/lists' },
  { href: '/dashboard/templates', label: 'Templates', icon: LayoutTemplate },
];

function isActive(pathname: string, href: string, exact?: boolean, match?: string) {
  if (exact) return pathname === href;
  if (match) return pathname.startsWith(match);
  return pathname.startsWith(href);
}

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
  search?: React.ReactNode;
}

export default function AppShell({ children, title, search }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, ready, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    if (ready && !session) router.replace('/login');
  }, [ready, router, session]);

  if (!ready || !session) return null;

  return (
    <div className="app">
      <div className="app-shell">
        <aside className="sidebar" aria-label="Main navigation">
          <Brand />
          <p className="side-label">Menu</p>
          <nav className="side-nav">
            {NAV.map(({ href, label, icon: Icon, exact, match }) => (
              <Link
                key={href}
                href={href}
                className={
                  isActive(pathname, href, exact, match) ? 'active' : undefined
                }
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
          <div className="sidebar-spacer" />
          <div className="sidebar-bottom">
            <strong>{session.username}</strong>
            <span>Local account</span>
          </div>
        </aside>

        <div className="app-content">
          <header className="app-header">
            <div className="container app-head">
              <button
                type="button"
                className="btn icon-btn mobile-menu-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={18} />
              </button>
              <div className="mobile-brand">
                <Brand />
              </div>
              {title && <h1 className="page-title">{title}</h1>}
              {search}
              <div className="app-actions">
                <ThemeToggle />
                <div className="card-menu-wrap">
                  <button type="button" className="btn user-menu-btn" aria-label="User menu" aria-expanded={userMenuOpen} onClick={() => setUserMenuOpen(!userMenuOpen)}>
                    <span className="user-avatar">{session.username.slice(0, 1).toUpperCase()}</span>
                  </button>
                  {userMenuOpen && <div className="card-menu user-dropdown" role="menu">
                    <span className="menu-username">{session.username}</span>
                    <button type="button" role="menuitem" onClick={() => { logout(); router.replace('/login'); }}>
                      Log out
                    </button>
                  </div>}
                </div>
              </div>
            </div>
          </header>

          <main className="main">{children}</main>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileOpen(false)}
          role="presentation"
        >
          <nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-nav-head">
              <Brand />
              <button
                type="button"
                className="btn icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>
            {NAV.map(({ href, label, icon: Icon, exact, match }) => (
              <Link
                key={href}
                href={href}
                className={
                  isActive(pathname, href, exact, match) ? 'active' : undefined
                }
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </Link>
            ))}
            <button type="button" onClick={() => { logout(); router.replace('/login'); }}>
              Log out
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
