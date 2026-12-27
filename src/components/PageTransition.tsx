import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_LABELS: Record<string, string> = {
  '/': 'HOME',
  '/repos': 'REPOS',
  '/contribute': 'CONTRIBUTE',
  '/community': 'COMMUNITY',
  '/events': 'EVENTS'
};

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/#+-';

type Phase = 'idle' | 'prep' | 'entering' | 'hold' | 'leaving';

function buildOrder(count: number, seed: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  let s = seed;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = Math.floor((s / 4294967296) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const rank = new Array<number>(count);
  arr.forEach((tileIdx, orderPos) => {
    rank[tileIdx] = orderPos;
  });
  return rank;
}

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [displayedLocation, setDisplayedLocation] = useState(location);
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('HOME');
  const [targetLabel, setTargetLabel] = useState('HOME');
  const [seed, setSeed] = useState(42);
  const [dims, setDims] = useState({ cols: 10, rows: 6 });

  const timersRef = useRef<number[]>([]);
  const scrambleRef = useRef<number | null>(null);
  const isFirstRef = useRef(true);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (scrambleRef.current) {
      window.clearInterval(scrambleRef.current);
      scrambleRef.current = null;
    }
  };

  useEffect(() => {
    const updateDims = () => {
      const mobile = window.innerWidth < 720;
      setDims(mobile ? { cols: 6, rows: 9 } : { cols: 10, rows: 6 });
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  const totalTiles = dims.cols * dims.rows;
  const orderRanks = useMemo(() => buildOrder(totalTiles, seed), [totalTiles, seed]);

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      return;
    }

    if (location.pathname === displayedLocation.pathname) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedLocation(location);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    clearTimers();
    const nextName = ROUTE_LABELS[location.pathname] ?? 'HOME';
    setTargetLabel(nextName);
    setLabel(nextName);
    setSeed((prev) => prev + 17);
    setPhase('prep');

    // Trigger transition on next paint so tiles smoothly animate in
    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setPhase('entering'));
    });

    // Phase 2: once tiles cover viewport, swap route & show cover stamp with quick scramble decode
    timersRef.current.push(
      window.setTimeout(() => {
        setDisplayedLocation(location);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPhase('hold');

        let iteration = 0;
        scrambleRef.current = window.setInterval(() => {
          setLabel(
            nextName
              .split('')
              .map((_ch, idx) => {
                if (idx < iteration) return nextName[idx];
                return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              })
              .join('')
          );
          iteration += 0.7;
          if (iteration >= nextName.length) {
            if (scrambleRef.current) window.clearInterval(scrambleRef.current);
            scrambleRef.current = null;
            setLabel(nextName);
          }
        }, 28);
      }, 330)
    );

    // Phase 3: peel tiles away to reveal the new page
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('leaving');
      }, 790)
    );

    // Phase 4: idle
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('idle');
      }, 1150)
    );

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimers();
    };
  }, [location.pathname]);

  const active = phase !== 'idle';

  return (
    <>
      <div key={displayedLocation.pathname} className="route-stage">
        {children}
      </div>

      {active && (
        <div
          className={`pt-overlay pt-${phase}`}
          aria-hidden="true"
          data-phase={phase}
        >
          {/* Randomized square pixel-tile grid */}
          <div
            className="pt-grid"
            style={{
              gridTemplateColumns: `repeat(${dims.cols}, 1fr)`,
              gridTemplateRows: `repeat(${dims.rows}, 1fr)`
            }}
          >
            {orderRanks.map((rank, i) => {
              const delay = Math.round((rank / totalTiles) * 210);
              return (
                <span
                  key={i}
                  className="pt-tile"
                  style={{ transitionDelay: `${delay}ms` }}
                />
              );
            })}
          </div>

          {/* Editorial cover stamp */}
          <div className="pt-stamp">
            <div className="pt-meta">
              <span>Odisha Students Code Community</span>
              <span>{targetLabel === 'HOME' ? 'Main page' : 'Switching page'}</span>
            </div>

            <div className="pt-center">
              <div className="pt-label">{label}</div>
              <div className="pt-rule">
                <span className="pt-seg s1" />
                <span className="pt-seg s2" />
                <span className="pt-seg s3" />
                <span className="pt-seg s4" />
              </div>
            </div>

            <div className="pt-foot">
              <span>OSCC · Odisha, India</span>
              <span>Loading</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
