import { ArrowUpRight, Moon, Search, Sun } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ROUTES, ORG } from '../data/org';

interface TopbarProps {
  onOpenPalette: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Topbar({ onOpenPalette, theme, onToggleTheme }: TopbarProps) {
  return (
    <header className="topbar">
      <Link to="/" className="topbar-brand">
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
          className="mobile-icon-btn"
          onClick={onOpenPalette}
          aria-label="Search pages and actions"
        >
          <Search size={16} />
        </button>
        <button
          type="button"
          className="mobile-icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <a
          href={ORG.connectInviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-join-cta"
        >
          Join
          <ArrowUpRight size={13} />
        </a>
      </div>
    </header>
  );
}
