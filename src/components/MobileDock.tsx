import { BookOpen, Calendar, FolderGit2, Home, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_ROUTES } from '../data/org';

function DockIcon({ to }: { to: string }) {
  switch (to) {
    case '/':
      return <Home size={15} strokeWidth={1.85} />;
    case '/repos':
      return <FolderGit2 size={15} strokeWidth={1.85} />;
    case '/contribute':
      return <BookOpen size={15} strokeWidth={1.85} />;
    case '/community':
      return <Users size={15} strokeWidth={1.85} />;
    case '/events':
      return <Calendar size={15} strokeWidth={1.85} />;
    default:
      return <Home size={15} strokeWidth={1.85} />;
  }
}

export function MobileDock() {
  return (
    <nav className="mobile-dock" aria-label="Mobile quick navigation">
      {NAV_ROUTES.map((route) => (
        <NavLink
          key={route.to}
          to={route.to}
          end={route.to === '/'}
          className={({ isActive }) => `mobile-dock-item${isActive ? ' active' : ''}`}
        >
          <DockIcon to={route.to} />
          <span className="mobile-dock-label">{route.short}</span>
        </NavLink>
      ))}
    </nav>
  );
}
