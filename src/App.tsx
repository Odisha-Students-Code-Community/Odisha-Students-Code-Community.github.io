import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { MobileDock } from './components/MobileDock';
import { PageTransition } from './components/PageTransition';
import { SpineRail } from './components/SpineRail';
import { Topbar } from './components/Topbar';
import { CommunityPage } from './pages/CommunityPage';
import { ContributePage } from './pages/ContributePage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { ReposPage } from './pages/ReposPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function RouteFrame() {
  const { pathname } = useLocation();
  return (
    <PageTransition>
      <div key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/repos" element={<ReposPage />} />
          <Route path="/contribute" element={<ContributePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </PageTransition>
  );
}

function Shell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('oscc-theme', theme);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0D0D0D' : '#ECEAE4');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <SpineRail />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="content-column">
        <Topbar
          onOpenPalette={() => setPaletteOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main id="main-content" style={{ flex: 1 }}>
          <RouteFrame />
        </main>
        <Footer />
        <MobileDock />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
