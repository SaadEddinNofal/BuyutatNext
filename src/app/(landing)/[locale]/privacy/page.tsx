import { notFound } from 'next/navigation';
import { getMessages, isLocale, locales } from '@/lib/i18n';
import { privacy } from '@/messages/privacy';
import { absolute } from '@/config/site';
import { Navbar } from '@/components/layout/Navbar';
import { localeMetadata } from '@/lib/seo';
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = privacy[locale];
  const base = localeMetadata(locale, getMessages(locale));
  return {
    ...base,
    title: t.title,
    description: t.intro,
    openGraph: {
      ...base.openGraph,
      title: t.title,
      description: t.intro,
      url: absolute(`/${locale}/privacy/`),
    },
    twitter: { ...base.twitter, title: t.title, description: t.intro },
    alternates: {
      canonical: absolute(`/${locale}/privacy/`),
      languages: {
        ar: absolute('/ar/privacy/'),
        en: absolute('/en/privacy/'),
        'x-default': absolute('/ar/privacy/'),
      },
    },
    robots: { index: true, follow: true },
  };
}
export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = privacy[locale];
  return (
    <div className="privacy-page">
      <Navbar locale={locale} t={getMessages(locale).nav} />
      <main className="wrap section">
        <p className="eyebrow">BUYUTAT / PRIVACY</p>
        <h1>{t.heading}</h1>
        <p className="lead">{t.intro}</p>
        {t.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <a className="text-link" href={`/${locale}/`}>
          {t.back}
        </a>
      </main>
    </div>
  );
}
