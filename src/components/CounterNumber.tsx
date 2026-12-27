import { useEffect, useRef, useState } from 'react';

interface CounterNumberProps {
  target: number;
  pad?: number;
  className?: string;
}

export function CounterNumber({ target, pad = 2, className = '' }: CounterNumberProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(target === 0 ? 0 : 0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 680;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(Math.round(eased * target));
            if (t < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={className}>
      {String(value).padStart(pad, '0')}
    </div>
  );
}
