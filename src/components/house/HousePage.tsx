import { HouseExperience } from './HouseExperience';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Arrow } from '@/components/ui/Icon';
import { PlatformPreview } from '@/components/sections/PlatformPreview';
import { structuredData } from '@/lib/seo';
import type { Locale, Messages } from '@/lib/i18n';
import { contacts, platform, social } from '@/config/site';

function Room({
  id,
  index,
  t,
  children,
  wide = false,
  label,
}: {
  id: string;
  index: number;
  t: Messages['house'];
  children: React.ReactNode;
  wide?: boolean;
  label: string;
}) {
  return (
    <section
      className={`room-stage room-${index} ${wide ? 'room-wide' : ''}`}
      id={id}
      aria-labelledby={`${id}-title`}
      data-room-index={index}
    >
      <div className="room-coordinate" aria-hidden="true">
        <span>BUYUTAT RESIDENCE</span>
        <span>0{index + 1} / 08</span>
      </div>
      <div className="room-copy" role="region" tabIndex={0} aria-label={t.rooms[index]}>
        <p className="section-label">{label}</p>
        <div className="room-name">
          <span className="room-number">0{index + 1}</span>
          <div>
            <span className="eyebrow">{t.rooms[index]}</span>
            <p>{t.roomNotes[index]}</p>
          </div>
        </div>
        {children}
      </div>
      {index === 0 && (
        <div className="property-hero-visual">
          <Image
            src="/images/damascus.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 700px) 90vw, 48vw"
            quality={75}
          />
          <div className="property-visual-label">
            <span>BUYUTAT</span>
            <strong>REAL ESTATE</strong>
          </div>
          <div className="property-visual-tag">buyutat.com</div>
        </div>
      )}
    </section>
  );
}

export function HousePage({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <HouseExperience t={t.house}>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Navbar locale={locale} t={t.nav} />
      <main id="main" className="house-story">
        <Room id="home" index={0} t={t.house} label={t.landing.sectionLabels[0]}>
          <p className="platform-eyebrow">{t.landing.eyebrow}</p>
          <h1 id="home-title">{t.hero.headline}</h1>
          <p className="room-lead">{t.hero.description}</p>
          <form
            className="property-search"
            action="https://buyutat.com/search-results/"
            method="get"
            role="search"
          >
            <label htmlFor="property-keyword">{t.landing.searchLabel}</label>
            <div>
              <input
                id="property-keyword"
                name="keyword"
                type="search"
                placeholder={t.landing.searchPlaceholder}
                maxLength={150}
              />
              <button type="submit">{t.landing.searchButton}</button>
            </div>
          </form>
          <div className="room-actions">
            <a className="button button-gold" href={platform}>
              {t.nav.explore}
            </a>
            <a className="text-link" href="#how">
              {t.nav.how}
            </a>
          </div>
          <ul className="property-categories" aria-label={t.landing.categoriesLabel}>
            {t.landing.categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
          <div className="entry-instruction" id="architecture">
            <span className="scroll-line" />
            <p>{t.house.hint}</p>
          </div>
          <p className="room-concept">{t.house.concept}</p>
        </Room>
        <Room id="about" index={1} t={t.house} label={t.landing.sectionLabels[1]}>
          <h2 id="about-title">{t.about.title}</h2>
          <p className="room-lead">{t.about.lead}</p>
          <p>{t.about.description}</p>
          <p>{t.about.detail}</p>
          <div className="room-pullquote">{t.about.caption}</div>
          <a className="text-link" href={platform}>
            {t.about.link}
            <Arrow diagonal />
          </a>
        </Room>
        <Room id="features" index={2} t={t.house} label={t.landing.sectionLabels[2]}>
          <h2 id="features-title">{t.features.title}</h2>
          <p>{t.features.intro}</p>
          <div className="gallery-features">
            {t.features.items.map((item, i) => (
              <details key={item.tag} open={i === 0}>
                <summary>
                  <span className="mono">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{item.text}</p>
              </details>
            ))}
          </div>
          <a className="text-link" href={platform}>
            {t.features.cta}
            <Arrow diagonal />
          </a>
        </Room>
        <Room id="damascus" index={3} t={t.house} label={t.landing.sectionLabels[3]}>
          <p className="eyebrow">{t.damascus.eyebrow}</p>
          <h2 id="damascus-title">{t.damascus.title}</h2>
          <p className="room-lead">{t.damascus.subtitle}</p>
          <p>{t.damascus.description}</p>
          <a className="text-link" href={platform}>
            {t.damascus.cta}
            <Arrow diagonal />
          </a>
        </Room>
        <Room id="how" index={4} t={t.house} label={t.landing.sectionLabels[4]}>
          <h2 id="how-title">{t.how.title}</h2>
          <p>{t.how.intro}</p>
          <ol className="study-steps">
            {t.how.steps.map((step, i) => (
              <li key={step.title}>
                <span className="mono">0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Room>
        <Room id="platform" index={5} t={t.house} label={t.landing.sectionLabels[5]} wide>
          <h2 id="platform-title">{t.preview.title}</h2>
          <p>{t.preview.description}</p>
          <PlatformPreview t={t.preview} />
          <a className="button button-gold" href={platform}>
            {t.preview.cta}
            <Arrow diagonal />
          </a>
        </Room>
        <Room id="faq" index={6} t={t.house} label={t.landing.sectionLabels[6]}>
          <h2 id="faq-title">{t.faq.title}</h2>
          <div className="faq-list house-faq">
            {t.faq.items.map((item, i) => (
              <details key={item.q}>
                <summary>
                  <span className="mono">0{i + 1}</span>
                  <h3>{item.q}</h3>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </Room>
        <Room id="contact" index={7} t={t.house} label={t.landing.sectionLabels[7]} wide>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.description}</p>
          <a className="button button-gold" href={platform}>
            {t.nav.explore}
            <Arrow diagonal />
          </a>
          <div className="terrace-contacts">
            {[
              { name: t.contact.wael, phone: contacts.wael, wa: contacts.whatsapp },
              { name: t.contact.hussein, phone: contacts.hussein, wa: contacts.husseinWhatsapp },
            ].map((person) => (
              <div key={person.phone}>
                <h3>{person.name}</h3>
                <a className="contact-phone" href={`tel:${person.phone}`} dir="ltr">
                  {person.phone.replace(/(\+963)(\d{3})(\d{3})(\d{3})/, '$1 $2 $3 $4')}
                </a>
                <a className="text-link" href={person.wa}>
                  {t.contact.whatsapp}
                  <Arrow diagonal />
                </a>
              </div>
            ))}
          </div>
          <a className="house-email" href={`mailto:${contacts.email}`}>
            {contacts.email}
            <Arrow diagonal />
          </a>
        </Room>
      </main>
      <footer className="house-footer">
        <div className="footer-brand">
          <BrandLogo alt={locale === 'ar' ? 'بيوتات للعقارات' : 'Buyutat Real Estate'} />
        </div>
        <p>{t.contact.footerText}</p>
        <div className="house-footer-links">
          {social.map((item) => (
            <a href={item.url} key={item.name}>
              {item.name}
              <Arrow diagonal />
            </a>
          ))}
          <a href={`/${locale}/privacy/`}>{t.contact.privacy}</a>
        </div>
        <div className="house-footer-bottom">
          <span>
            © {new Date().getFullYear()} {t.contact.rights}
          </span>
          <span>{t.contact.platformNote}</span>
          <a href="#home">{t.contact.back} ↑</a>
        </div>
      </footer>
      <div
        data-buyutat-structured-data
        dangerouslySetInnerHTML={{
          __html: `<script type="application/ld+json">${JSON.stringify(structuredData(locale, t)).replace(/</g, '\\u003c')}</script>`,
        }}
      />
    </HouseExperience>
  );
}
