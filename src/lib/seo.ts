import type { Metadata } from 'next';
import { absolute, contacts, languageAlternates, platform, siteUrl, social } from '@/config/site';
import type { Locale, Messages } from './i18n';
export function localeMetadata(locale: Locale, t: Messages): Metadata {
  return {
    metadataBase: siteUrl,
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: absolute(`/${locale}/`), languages: languageAlternates },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: 'Buyutat | بيوتات',
      title: t.meta.title,
      description: t.meta.description,
      url: absolute(`/${locale}/`),
      locale: locale === 'ar' ? 'ar_SY' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_SY'],
      images: [
        {
          url: absolute(`/images/share-${locale}.jpg`),
          width: 1200,
          height: 630,
          alt: t.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [absolute(`/images/share-${locale}.jpg`)],
    },
    icons: { icon: '/images/buyutat-mark.png', apple: '/images/buyutat-mark.png' },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}
export function structuredData(locale: Locale, t: Messages) {
  const org = platform + '#organization',
    website = absolute('/#website'),
    page = absolute(`/${locale}/`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'بيوتات للعقارات',
        alternateName: ['Buyutat', 'Buyutat Real Estate', 'بيوتات'],
        url: platform,
        logo: {
          '@type': 'ImageObject',
          url: absolute('/images/buyutat-mark.png'),
          width: 372,
          height: 418,
        },
        description: t.contact.footerText,
        email: contacts.email,
        telephone: contacts.wael,
        sameAs: social.map((x) => x.url),
      },
      {
        '@type': 'WebSite',
        '@id': website,
        url: absolute('/'),
        name: 'Buyutat | بيوتات',
        inLanguage: ['ar', 'en'],
        publisher: { '@id': org },
      },
      {
        '@type': 'WebPage',
        '@id': page + '#webpage',
        url: page,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        isPartOf: { '@id': website },
        about: { '@id': org },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absolute(`/images/share-${locale}.jpg`),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': page + '#faq',
        url: page + '#faq',
        inLanguage: locale,
        isPartOf: { '@id': page + '#webpage' },
        mainEntity: t.faq.items.map((x) => ({
          '@type': 'Question',
          name: x.q,
          acceptedAnswer: { '@type': 'Answer', text: x.a },
        })),
      },
    ],
  };
}
