'use client';

import { Container, Group, Menu, Anchor, Box, Burger } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';
import { type Locale } from '@/i18n';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import Link from 'next/link';
import { NavLogo } from '@/app/components/NavLogo/NavLogo';

interface HeaderDesktopProps {
  mobileMenuOpened: boolean;
  toggleMobileMenu: () => void;
}

export function HeaderDesktop({ mobileMenuOpened, toggleMobileMenu }: HeaderDesktopProps) {
  const t = useTranslations('header.nav');
  const pathname = usePathname() ?? '/';
  const currentLocale = useLocale();

  // Active path helper
  const currentPath = useMemo(() => pathname.split('/').slice(2).join('/'), [pathname]);
  const isActive = (path: string) => {
    if (path === '') return currentPath === '';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const navStyle = (active: boolean) => ({
    textDecoration: 'none',
    padding: '8px 12px',
    color: active ? '#0f75ff' : '#1f2937',
    borderBottom: active ? '2px solid #0f75ff' : 'none',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontWeight: active ? 700 : 500,
  });

  return (
    <Box bg="white">
      <Container size="xl">
        <Group h={70} justify="space-between">
          {/* Logo */}
          <NavLogo currentLocale={currentLocale as Locale} />

          {/* Desktop Navigation */}
          <Group gap="xl" visibleFrom="md">
            <Anchor component={Link} href={`/${currentLocale}`} style={navStyle(isActive(''))}>
              {t('home')}
            </Anchor>

            {/* Services Menu */}
            <Menu id="services-menu" shadow="md" width={200}>
              <Menu.Target>
                <Anchor
                  style={navStyle(isActive('tours') || isActive('visa') || isActive('flights'))}
                >
                  {t('services')}
                  <IconChevronDown size={16} />
                </Anchor>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item
                  component={Link}
                  href={`/${currentLocale}/tours`}
                  c={isActive('tours') ? 'ft' : undefined}
                >
                  {t('tours')}
                </Menu.Item>
                <Menu.Item
                  component={Link}
                  href={`/${currentLocale}/visa`}
                  c={isActive('visa') ? 'ft' : undefined}
                >
                  {t('visa')}
                </Menu.Item>
                <Menu.Item
                  component={Link}
                  href={`/${currentLocale}/flight-ticket`}
                  c={isActive('flights') ? 'ft' : undefined}
                >
                  {t('flights')}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>

            <Anchor
              component={Link}
              href={`/${currentLocale}/about`}
              style={navStyle(isActive('about'))}
            >
              {t('about')}
            </Anchor>
            <Anchor
              component={Link}
              href={`/${currentLocale}/contact`}
              style={navStyle(isActive('contact'))}
            >
              {t('contact')}
            </Anchor>
          </Group>

          {/* Mobile Menu Button */}
          <Burger opened={mobileMenuOpened} onClick={toggleMobileMenu} hiddenFrom="md" size="sm" />
        </Group>
      </Container>
    </Box>
  );
}
