import { setRequestLocale } from 'next-intl/server';
import { type Locale } from '@/i18n';
import { ToursPageClient } from './ToursPageClient';

export default async function ToursPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ToursPageClient />;
}
