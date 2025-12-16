'use client';

import { Text, Anchor, Box, Drawer, Stack, Divider, Group } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import { FacebookIcon, TikTokIcon } from '@/app/components/icons';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LanguageMenu } from '@/app/components/LanguageMenu/LanguageMenu';

interface HeaderMobileProps {
  mobileMenuOpened: boolean;
  closeMobileMenu: () => void;
}

export function HeaderMobile({ mobileMenuOpened, closeMobileMenu }: HeaderMobileProps) {
  const t = useTranslations('header.nav');
  const pathname = usePathname() ?? '/';
  const currentLocale = useLocale();
  const [servicesOpened, setServicesOpened] = useState(false);

  // Active path helper
  const currentPath = useMemo(() => pathname.split('/').slice(2).join('/'), [pathname]);
  const isActive = (path: string) => {
    if (path === '') return currentPath === '';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <Drawer
      opened={mobileMenuOpened}
      onClose={closeMobileMenu}
      position="right"
      size="75%"
      padding="md"
      title={
        <Text size="lg" fw={700} c="dark">
          Menu
        </Text>
      }
      styles={{
        header: {
          borderBottom: '1px solid #e9ecef',
        },
      }}
    >
      <Stack gap="md">
        {/* Mobile Language Selector */}
        <Box>
          <Text size="sm" fw={500} c="dimmed" mb="xs">
            {t('language', { fallback: 'Language' })}
          </Text>
          <LanguageMenu variant="mobile" fullWidth />
        </Box>

        <Divider />

        {/* Mobile Navigation Links */}
        <Stack gap="sm">
          <Anchor
            component={Link}
            href={`/${currentLocale}`}
            onClick={closeMobileMenu}
            c={isActive('') ? 'ft' : 'dark'}
            fw={isActive('') ? 600 : 500}
            style={{
              textDecoration: 'none',
              padding: '8px 0',
            }}
          >
            {t('home')}
          </Anchor>

          {/* Mobile Services Expandable */}
          <Box>
            <Anchor
              c={isActive('tours') || isActive('visa') || isActive('flights') ? 'ft' : 'dark'}
              fw={isActive('tours') || isActive('visa') || isActive('flights') ? 600 : 500}
              onClick={() => setServicesOpened(!servicesOpened)}
              style={{
                textDecoration: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 0',
              }}
            >
              {t('services')}
              <IconChevronRight
                size={16}
                style={{
                  transform: servicesOpened ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s',
                }}
              />
            </Anchor>

            {servicesOpened && (
              <Stack gap="xs" mt="xs" ml="md">
                <Anchor
                  component={Link}
                  href={`/${currentLocale}/tours`}
                  onClick={closeMobileMenu}
                  c={isActive('tours') ? 'ft' : 'dimmed'}
                  fw={isActive('tours') ? 600 : 400}
                  size="sm"
                  style={{
                    textDecoration: 'none',
                    padding: '4px 0',
                  }}
                >
                  {t('tours')}
                </Anchor>
                <Anchor
                  component={Link}
                  href={`/${currentLocale}/visa`}
                  onClick={closeMobileMenu}
                  c={isActive('visa') ? 'ft' : 'dimmed'}
                  fw={isActive('visa') ? 600 : 400}
                  size="sm"
                  style={{
                    textDecoration: 'none',
                    padding: '4px 0',
                  }}
                >
                  {t('visa')}
                </Anchor>
                <Anchor
                  component={Link}
                  href={`/${currentLocale}/flights`}
                  onClick={closeMobileMenu}
                  c={isActive('flights') ? 'ft' : 'dimmed'}
                  fw={isActive('flights') ? 600 : 400}
                  size="sm"
                  style={{
                    textDecoration: 'none',
                    padding: '4px 0',
                  }}
                >
                  {t('flights')}
                </Anchor>
              </Stack>
            )}
          </Box>

          <Anchor
            component={Link}
            href={`/${currentLocale}/about`}
            onClick={closeMobileMenu}
            c={isActive('about') ? 'ft' : 'dark'}
            fw={isActive('about') ? 600 : 500}
            style={{
              textDecoration: 'none',
              padding: '8px 0',
            }}
          >
            {t('about')}
          </Anchor>

          <Anchor
            component={Link}
            href={`/${currentLocale}/contact`}
            onClick={closeMobileMenu}
            c={isActive('contact') ? 'ft' : 'dark'}
            fw={isActive('contact') ? 600 : 500}
            style={{
              textDecoration: 'none',
              padding: '8px 0',
            }}
          >
            {t('contact')}
          </Anchor>
        </Stack>

        <Divider />

        {/* Mobile Social Links */}
        <Box>
          <Text size="sm" fw={500} c="dimmed" mb="xs">
            {t('followUs') || 'Follow Us'}
          </Text>
          <Group gap="md">
            <Anchor
              href="https://facebook.com"
              target="_blank"
              c="dimmed"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'color 0.2s',
              }}
              className="hover-facebook"
            >
              <FacebookIcon size={20} />
              <Text size="sm">Facebook</Text>
            </Anchor>
            <Anchor
              href="https://tiktok.com"
              target="_blank"
              c="dimmed"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'color 0.2s',
              }}
              className="hover-tiktok"
            >
              <TikTokIcon size={20} />
              <Text size="sm">TikTok</Text>
            </Anchor>
          </Group>
        </Box>
      </Stack>
    </Drawer>
  );
}
