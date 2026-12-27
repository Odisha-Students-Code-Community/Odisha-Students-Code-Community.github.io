import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ROUTES, ORG } from '../data/org';

interface TopbarProps {
  onOpenPalette: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Topbar({ onOpenPalette, theme, onToggleTheme }: TopbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="topbar-brand" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            style={{ width: 8, height: 8, background: 'var(--crimson)', display: 'inline-block' }}
          />
          <span>OSCC</span>
        </Link>

        <nav className="topbar-nav" aria-label="Primary navigation">
          {NAV_ROUTES.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `topbar-link${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="topbar-search"
            onClick={onOpenPalette}
            aria-label="Search pages and actions"
            title="Search (Ctrl+K)"
          >
            <Search size={13} />
            <span className="search-label">Search</span>
          </button>
          <button
            type="button"
            className="topbar-theme"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="search-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a
            href={ORG.connectInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-cta"
          >
            Join Org
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mobile-actions-row">
          <button
            type="button"
            className="mobile-theme-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <nav className={`mobile-drawer${open ? ' open' : ''}`} aria-label="Mobile navigation">
        {NAV_ROUTES.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={() => setOpen(false)}
            className={({ isActive }) => `mobile-drawer-link${isActive ? ' active' : ''}`}
          >
            <span>{item.label}</span>
            <span>→</span>
          </NavLink>
        ))}
        <button
          type="button"
          className="mobile-drawer-link"
          style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: 'var(--rule-dark)', cursor: 'pointer', textAlign: 'left' }}
          onClick={() => {
            setOpen(false);
            onOpenPalette();
          }}
        >
          <span>Search</span>
          <Search size={14} />
        </button>
        <a
          href={ORG.connectInviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-drawer-link"
          style={{ background: 'var(--crimson)', color: '#fff', borderBottom: 'none' }}
          onClick={() => setOpen(false)}
        >
          <span>Join Organization</span>
          <ArrowUpRight size={15} />
        </a>
      </nav>
    </>
  );
}
