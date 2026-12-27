import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Calendar, FolderGit2, Home, Users } from 'lucide-react';
import { NAV_ROUTES, ORG } from '../data/org';

function RailIcon({ to }: { to: string }) {
  switch (to) {
    case '/':
      return <Home size={15} strokeWidth={1.8} />;
    case '/repos':
      return <FolderGit2 size={15} strokeWidth={1.8} />;
    case '/contribute':
      return <BookOpen size={15} strokeWidth={1.8} />;
    case '/community':
      return <Users size={15} strokeWidth={1.8} />;
    case '/events':
      return <Calendar size={15} strokeWidth={1.8} />;
    default:
      return <Home size={15} strokeWidth={1.8} />;
  }
}

export function SpineRail() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside className="spine-rail" aria-label="Quick navigation rail">
      <Link to="/" aria-label="OSCC Home">
        <img
          src="/oscc-logo.png"
          alt="OSCC"
          className="spine-mark"
          width={30}
          height={30}
        />
      </Link>

      <nav className="spine-indices" aria-label="Page icons">
        {NAV_ROUTES.map((route) => (
          <NavLink
            key={route.to}
            to={route.to}
            end={route.to === '/'}
            title={route.label}
            aria-label={route.label}
            className={({ isActive }) => `spine-idx${isActive ? ' active' : ''}`}
          >
            <RailIcon to={route.to} />
          </NavLink>
        ))}
      </nav>

      <div className="spine-bottom">
        <div className="spine-progress-track" aria-hidden="true">
          <div className="spine-progress-fill" style={{ height: `${scrollPct}%` }} />
        </div>
        <span className="spine-coords">{ORG.locationLabel}</span>
      </div>
    </aside>
  );
}
