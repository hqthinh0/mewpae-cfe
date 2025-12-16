import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { theme } from '@/app/theme/theme';
import { Providers } from '../providers';
import { Header } from '../layout/Header/Header';
import { Footer } from '../layout/Footer/Footer';
import { ScrollToTop } from '../components/ScrollToTop/ScrollToTop';
import { FloatingContact } from '../components/FloatingContact/FloatingContact';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { defaultLocale, locales, type Locale } from '@/i18n';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const resolvedLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  // Inform next-intl which locale is active (avoids 404 from missing locale)
  setRequestLocale(resolvedLocale);

  // Load messages for the resolved locale
  const messages = (await import(`../../messages/${resolvedLocale}.json`)).default;

  return (
    <NextIntlClientProvider messages={messages}>
      <Providers>
        <MantineProvider theme={{ ...theme }}>
          <ModalsProvider>
            <Header />
            {children}
            <Footer />
            <ScrollToTop />
            {/* <FloatingContact /> */}
          </ModalsProvider>
        </MantineProvider>
      </Providers>
    </NextIntlClientProvider>
  );
}
