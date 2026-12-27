import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NAV_ROUTES, ORG } from '../data/org';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface PaletteEntry {
  id: string;
  label: string;
  meta: string;
  run: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<PaletteEntry[]>(() => {
    const pages = NAV_ROUTES.map((route) => ({
      id: `route-${route.to}`,
      label: route.label,
      meta: 'Page',
      run: () => {
        navigate(route.to);
        onClose();
      }
    }));

    const actions: PaletteEntry[] = [
      {
        id: 'ext-join',
        label: 'Request Organization Invite',
        meta: 'GitHub',
        run: () => {
          window.open(ORG.connectInviteUrl, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'ext-propose',
        label: 'Propose an Unfinished Repository',
        meta: 'Issue',
        run: () => {
          window.open(ORG.proposeRepoUrl, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'ext-org',
        label: 'Open OSCC GitHub Organization',
        meta: 'GitHub',
        run: () => {
          window.open(ORG.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        meta: 'Theme',
        run: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: 'ext-coc',
        label: 'Read Code of Conduct',
        meta: 'Policy',
        run: () => {
          window.open(ORG.codeOfConductUrl, '_blank', 'noopener,noreferrer');
          onClose();
        }
      }
    ];

    return [...pages, ...actions];
  }, [navigate, onClose, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) => e.label.toLowerCase().includes(q) || e.meta.toLowerCase().includes(q)
    );
  }, [entries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[active]) {
        e.preventDefault();
        filtered[active].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="palette-mask"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={onClose}
    >
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div className="palette-bar">
          <Search size={15} />
          <input
            ref={inputRef}
            type="text"
            className="palette-field"
            placeholder="Jump to a page or action..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
          />
          <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
            Esc
          </span>
        </div>

        <div className="palette-results">
          {filtered.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              No matches for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`palette-row${idx === active ? ' selected' : ''}`}
                onMouseEnter={() => setActive(idx)}
                onClick={item.run}
              >
                <span>{item.label}</span>
                <span className="palette-row-meta">
                  {item.meta} <ArrowRight size={11} style={{ display: 'inline' }} />
                </span>
              </button>
            ))
          )}
        </div>

        <div className="palette-foot">
          <span>Use arrow keys and Enter</span>
          <span>OSCC Search</span>
        </div>
      </div>
    </div>
  );
}
