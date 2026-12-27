import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: '/hero-1.jpg',
    alt: 'Minimalist brutalist concrete and folded drafting paper geometry',
    caption: 'Drafting & structure'
  },
  {
    src: '/hero-2.jpg',
    alt: 'Minimal overhead student developer desk with mechanical keyboard and grid notebook',
    caption: 'Built at the desk'
  }
];

const AUTO_INTERVAL_MS = 5500;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <div
      className="hero-bg-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero background gallery"
    >
      {SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== index}
          className={`hero-bg-slide${i === index ? ' active' : ''}`}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}

      <div className="hero-bg-scrim" aria-hidden="true" />

      <div className="hero-carousel-controls">
        <span className="hero-carousel-caption mono">{SLIDES[index]?.caption}</span>

        <div className="hero-carousel-bar">
          <div className="hero-carousel-dots" role="tablist" aria-label="Choose background image">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${slide.caption}`}
                className={`hero-dot${i === index ? ' active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div className="hero-carousel-arrows">
            <button
              type="button"
              className="hero-arrow"
              onClick={prev}
              aria-label="Previous background image"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="hero-arrow"
              onClick={next}
              aria-label="Next background image"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
