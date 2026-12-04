import { useEffect, useState } from 'react';
import './AltitudeRail.css';

const STOPS = [
  { id: 'home', code: '01', label: 'Home', hex: '#5C3976', pct: '0%' },
  { id: 'about', code: '02', label: 'About', hex: '#533370', pct: '20%' },
  { id: 'research', code: '03', label: 'Research', hex: '#4E2F6A', pct: '33%' },
  { id: 'skills', code: '04', label: 'Skills', hex: '#39255F', pct: '55%' },
  { id: 'projects', code: '05', label: 'Projects', hex: '#2A1E56', pct: '67%' },
  { id: 'contact', code: '06', label: 'Contact', hex: '#1D164D', pct: '100%' },
];

const TICKS = Array.from({ length: 12 }, (_, i) => i);

/**
 * Desktop-only telemetry rail anchored to the left gutter, directly echoing
 * the vertical coordinate axis and index gauge of the Orion Nebula card.
 */
const AltitudeRail = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const probe = window.innerHeight * 0.35;
      let current = STOPS[0].id;
      for (const stop of STOPS) {
        const el = document.getElementById(stop.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe) {
          current = stop.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeStop = STOPS.find((s) => s.id === activeId) || STOPS[0];

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <aside className="altitude-rail" aria-label="Section telemetry">
      <div className="altitude-header">
        <div className="altitude-gauge" aria-hidden>
          {TICKS.map((t) => (
            <span key={t} className={t % 3 === 0 ? 'major' : ''} />
          ))}
        </div>
        <div className="altitude-readout tnum">
          <span className="altitude-current">{activeStop.code}</span>
          <span className="altitude-total">/06</span>
        </div>
      </div>

      <div className="altitude-axis">
        <span className="altitude-line" aria-hidden />
        {STOPS.map((stop) => {
          const isActive = stop.id === activeId;
          return (
            <button
              key={stop.id}
              type="button"
              className={`altitude-stop ${isActive ? 'active' : ''}`}
              onClick={() => jumpTo(stop.id)}
              aria-label={`Jump to ${stop.label}`}
              aria-current={isActive ? 'location' : undefined}
            >
              <span className="altitude-tick" aria-hidden />
              <span className="altitude-meta">
                <span className="altitude-label">{stop.label}</span>
                <span className="altitude-hex">{stop.hex}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="altitude-foot">
        <span className="altitude-coord">M42 · 1,344 LY</span>
      </div>
    </aside>
  );
};

export default AltitudeRail;
