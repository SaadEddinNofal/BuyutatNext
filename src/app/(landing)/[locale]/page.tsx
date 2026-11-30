import { notFound } from 'next/navigation';
import { getMessages, isLocale, locales } from '@/lib/i18n';
import { localeMetadata } from '@/lib/seo';
import { HousePage } from '@/components/house/HousePage';
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return localeMetadata(locale, getMessages(locale));
}
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HousePage locale={locale} t={getMessages(locale)} />;
}
