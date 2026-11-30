'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Component, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Messages } from '@/lib/i18n';
import { Arrow } from '@/components/ui/Icon';
const BuildingScene = dynamic(() => import('./BuildingScene'), { ssr: false });
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export function Architecture({ t }: { t: Messages['architecture'] }) {
  const [active, setActive] = useState(false);
  const [reset, setReset] = useState(0);
  const reduced = useReducedMotion();
  return (
    <div className={`architecture-viewport ${active ? 'scene-active' : ''}`}>
      <div className="draft-grid" aria-hidden="true" />
      <span className="drawing-label mono" aria-hidden="true">
        BUYUTAT / ARCHITECTURAL STUDY
        <br />
        FORM · LIGHT · SPACE
      </span>
      <Image
        src="/images/architecture-study.svg"
        alt={t.alt}
        width={1200}
        height={720}
        className="architecture-fallback"
        sizes="(max-width:768px) 92vw, 1100px"
      />
      {active && (
        <SceneBoundary
          key={reset}
          fallback={
            <p className="scene-error" role="status">
              {t.unavailable}
            </p>
          }
        >
          <div className="canvas-layer" aria-label={t.alt}>
            <BuildingScene fallback={t.unavailable} />
          </div>
        </SceneBoundary>
      )}
      <div className="architecture-controls">
        {active ? (
          <>
            <span className="fine-print">{t.hint}</span>
            <div>
              <button type="button" className="small-button" onClick={() => setReset(reset + 1)}>
                {t.reset}
              </button>
              <button type="button" className="small-button" onClick={() => setActive(false)}>
                {t.static}
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="fine-print">{reduced ? t.reduced : t.staticLabel}</span>
            <button className="button button-ink" type="button" onClick={() => setActive(true)}>
              {t.activate}
              <Arrow diagonal />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
