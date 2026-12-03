'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Component, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useTheme } from 'next-themes';
import type { Messages } from '@/lib/i18n';
import { Arrow } from '@/components/ui/Icon';

const HouseScene = dynamic(() => import('./HouseScene'), { ssr: false });
const roomIds = ['home', 'about', 'features', 'damascus', 'how', 'platform', 'faq', 'contact'];

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HouseExperience({ children, t }: { children: ReactNode; t: Messages['house'] }) {
  const root = useRef<HTMLDivElement>(null),
    progress = useRef(0);
  const pendingRoom = useRef<number | null>(null);
  const [active, setActive] = useState(0),
    [simple, setSimple] = useState(true),
    [mapOpen, setMapOpen] = useState(false);
  const [loadScene, setLoadScene] = useState(false),
    [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!mapOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMapOpen(false);
        (root.current?.querySelector('.compass-current') as HTMLButtonElement | null)?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mapOpen]);

  useLayoutEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const stages = roomIds.map((id) => document.getElementById(id));
      const probe = window.scrollY;
      const centers = stages.map((el) =>
        el ? el.getBoundingClientRect().top + window.scrollY : 0,
      );
      let value = 0;
      for (let i = 0; i < centers.length - 1; i++) {
        if (probe >= centers[i])
          value = i + Math.min(1, (probe - centers[i]) / Math.max(1, centers[i + 1] - centers[i]));
      }
      value = Math.max(0, Math.min(roomIds.length - 1, value));
      progress.current = value;
      const index = Math.round(value);
      setActive(index);
      if (window.location.hash !== `#${roomIds[index]}`) {
        window.history.replaceState(null, '', `#${roomIds[index]}`);
      }
      root.current?.style.setProperty('--house-progress', String(value / (roomIds.length - 1)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Measure the NEW layout and align it before mounting WebGL. Otherwise the
    // old reading-mode scroll position sends the camera flying through rooms.
    if (pendingRoom.current !== null) {
      const id = roomIds[pendingRoom.current];
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      pendingRoom.current = null;
      update();
      setLoadScene(!simple);
    } else update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [simple]);

  const toggle = () => {
    pendingRoom.current = active;
    setLoadScene(false);
    setReady(false);
    setFailed(false);
    setMapOpen(false);
    setSimple(!simple);
  };
  const move = (index: number) => {
    document.getElementById(roomIds[index])?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'start',
    });
    setMapOpen(false);
  };

  return (
    <div
      ref={root}
      className="house-experience"
      data-view={simple ? 'simple' : 'immersive'}
      data-scene-ready={ready && !failed}
    >
      <div className="house-world" aria-hidden="true">
        {!simple && (
          <Image src="/images/house-entry.svg" alt="" fill className="house-static" sizes="100vw" />
        )}
        {loadScene && !simple && !failed && (
          <div className="house-webgl" style={{ opacity: ready ? 1 : 0 }}>
            <SceneBoundary onFailure={() => setFailed(true)}>
              <HouseScene
                progress={progress}
                dark={resolvedTheme === 'dark'}
                onReady={() => setReady(true)}
                onFailure={() => setFailed(true)}
              />
            </SceneBoundary>
          </div>
        )}
        <div className="house-world-shade" />
      </div>
      <div className="house-view-controls">
        <button type="button" onClick={toggle}>
          {simple ? t.immersive : t.simple}
          <span aria-hidden="true">{simple ? '3D' : '−'}</span>
        </button>
        {loadScene && !ready && !failed && !simple && <span role="status">{t.loading}</span>}
        {failed && !simple && <span role="status">{t.fallback}</span>}
      </div>
      {children}
      <nav className="house-compass" aria-label={t.map}>
        <button
          className="compass-step"
          type="button"
          disabled={active === 0}
          onClick={() => move(active - 1)}
          aria-label={t.previous}
        >
          <Arrow />
        </button>
        <button
          className="compass-current"
          type="button"
          aria-expanded={mapOpen}
          aria-controls="house-room-guide"
          onClick={() => setMapOpen(!mapOpen)}
        >
          <span className="mono">{String(active + 1).padStart(2, '0')} / 08</span>
          <span>{t.rooms[active]}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
          >
            <path d="M2 2h6v6H2zm10 0h6v6h-6zM2 12h6v6H2zm10 0h6v6h-6z" />
          </svg>
        </button>
        <button
          className="compass-step"
          type="button"
          disabled={active === 7}
          onClick={() => move(active + 1)}
          aria-label={t.next}
        >
          <Arrow />
        </button>
        <div className="compass-progress" aria-hidden="true" />
      </nav>
      <div className="house-room-guide" id="house-room-guide" hidden={!mapOpen}>
        <div className="guide-heading">
          <p>{t.map}</p>
          <button type="button" onClick={() => setMapOpen(false)} aria-label={t.closeMap}>
            ×
          </button>
        </div>
        <p className="guide-hint">{t.keyboard}</p>
        <div className="room-plan">
          {roomIds.map((id, i) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={i === active ? 'step' : undefined}
              onClick={(e) => {
                e.preventDefault();
                move(i);
              }}
            >
              <span className="mono">0{i + 1}</span>
              <strong>{t.rooms[i]}</strong>
              <small>{t.roomNotes[i]}</small>
            </a>
          ))}
        </div>
      </div>
      <div className="house-room-status" aria-live="polite" aria-atomic="true">
        <span>
          {t.room} {active + 1} {t.of} 8: {t.rooms[active]}
        </span>
      </div>
    </div>
  );
}
