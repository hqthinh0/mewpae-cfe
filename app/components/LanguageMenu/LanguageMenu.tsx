'use client';

import { Button, Menu } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import { VietnamFlag, USAFlag, ChinaFlag, TaiwanFlag } from '@/app/components/icons';

// Language data
const languageData: Record<Locale, { flag: React.ReactNode; label: string }> = {
  vi: { flag: <VietnamFlag width={20} height={14} />, label: 'Tiếng Việt' },
  en: { flag: <USAFlag width={20} height={14} />, label: 'English' },
  'zh-CN': { flag: <ChinaFlag width={20} height={14} />, label: '中文(简体)' },
  'zh-TW': { flag: <TaiwanFlag width={20} height={14} />, label: '中文(繁體)' },
};

interface LanguageMenuProps {
  variant?: 'desktop' | 'mobile';
  fullWidth?: boolean;
}

export function LanguageMenu({ variant = 'desktop', fullWidth = false }: LanguageMenuProps) {
  const pathname = usePathname() ?? '/';
  const currentLocale = useLocale() as Locale;
  const router = useRouter();

  // Change language function
  const changeLanguage = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;
    const withoutLocale = pathname.replace(/^\/(?:vi|en|zh-CN|zh-TW)(?=\/|$)/, '') || '/';
    const suffix = withoutLocale === '/' ? '' : withoutLocale;
    const target = `/${newLocale}${suffix}`;
    router.replace(target);
    router.refresh();
  };

  if (variant === 'mobile') {
    return (
      <Menu id="language-menu-mobile" shadow="md" width="target">
        <Menu.Target>
          <Button
            variant="default"
            fullWidth={fullWidth}
            justify="space-between"
            leftSection={languageData[currentLocale].flag}
            rightSection={<IconChevronDown size={16} />}
            styles={{
              root: {
                fontWeight: 500,
              },
            }}
          >
            {languageData[currentLocale].label}
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          {locales.map((locale) => (
            <Menu.Item
              key={locale}
              onClick={() => changeLanguage(locale)}
              leftSection={languageData[locale].flag}
              bg={locale === currentLocale ? 'gray.1' : undefined}
            >
              {languageData[locale].label}
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    );
  }

  return (
    <Menu id="language-menu" shadow="md" width={180} withinPortal={false}>
      <Menu.Target>
        <Button
          id="language-menu-trigger"
          variant="default"
          size="xs"
          c="dark"
          bg="white"
          leftSection={languageData[currentLocale].flag}
          rightSection={<IconChevronDown size={14} />}
          styles={{
            root: {
              height: '28px',
              padding: '0 8px',
            },
            section: {
              marginLeft: 4,
              marginRight: 4,
            },
          }}
        >
          {languageData[currentLocale].label}
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        {locales.map((locale) => (
          <Menu.Item
            key={locale}
            onClick={() => changeLanguage(locale)}
            leftSection={languageData[locale].flag}
            bg={locale === currentLocale ? 'gray.1' : undefined}
          >
            {languageData[locale].label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
