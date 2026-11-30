'use client';
import { useState } from 'react';
import Image from 'next/image';
import type { Messages } from '@/lib/i18n';
import { Arrow } from '@/components/ui/Icon';
const pages = [
  { src: '/images/platform-home.jpg', url: 'https://buyutat.com/' },
  { src: '/images/platform-listings.jpg', url: 'https://buyutat.com/area/mazzeh/' },
  {
    src: '/images/platform-search.jpg',
    url: 'https://buyutat.com/search-results/?keyword=%D8%A7%D9%84%D9%85%D8%B2%D8%A9',
  },
  {
    src: '/images/platform-property.jpg',
    url: 'https://buyutat.com/property/dpartment-for-sale-rukn-al-din-115/',
  },
];
export function PlatformPreview({ t }: { t: Messages['preview'] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="preview-tabs" role="tablist" aria-label={t.title}>
        {t.tabs.map((tab, i) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`preview-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`preview-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              let n = active;
              if (e.key === 'ArrowRight') n = (active + 1) % pages.length;
              else if (e.key === 'ArrowLeft') n = (active + pages.length - 1) % pages.length;
              else if (e.key === 'Home') n = 0;
              else if (e.key === 'End') n = pages.length - 1;
              else return;
              e.preventDefault();
              setActive(n);
              document.getElementById(`preview-tab-${n}`)?.focus();
            }}
          >
            <span className="mono">0{i + 1}</span>
            {tab}
          </button>
        ))}
      </div>
      <div className="browser-frame">
        <div className="browser-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <div dir="ltr">buyutat.com</div>
          <Arrow diagonal />
        </div>
        {pages.map((page, i) => (
          <div
            key={page.src}
            role="tabpanel"
            id={`preview-panel-${i}`}
            aria-labelledby={`preview-tab-${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="preview-panel"
          >
            <Image
              src={page.src}
              alt={t.alts[i]}
              width={1245}
              height={600}
              sizes="(max-width: 768px) 92vw, 1000px"
              className={`platform-screenshot screenshot-${i}`}
            />
            <a className="preview-open" href={page.url} aria-label={t.open}>
              <Arrow diagonal />
            </a>
          </div>
        ))}
      </div>
      <p className="fine-print preview-note">{t.note}</p>
    </>
  );
}
