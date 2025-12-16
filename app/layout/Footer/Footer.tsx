'use client';

import { Container, Group, Text, Stack, Box, Grid, Anchor, Divider } from '@mantine/core';
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandYoutube,
  IconBrandPinterest,
} from '@tabler/icons-react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { type Locale } from '@/i18n';
import Image from 'next/image';

// Get current year as a constant to avoid hydration mismatches
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale() as Locale;

  const companyLinks = [
    { label: t('company.aboutUs'), href: `/${locale}/about` },
    { label: t('company.career'), href: `/${locale}/career` },
    { label: t('company.blog'), href: `/${locale}/blog` },
    { label: t('company.partner'), href: `/${locale}/partner` },
    { label: t('company.contact'), href: `/${locale}/contact` },
  ];

  const serviceLinks = [
    { label: t('services.tourBooking'), href: `/${locale}/tours` },
    { label: t('services.visaOnline'), href: `/${locale}/visa` },
    { label: t('services.travelGuide'), href: `/${locale}/guide` },
    { label: t('services.carService'), href: `/${locale}/car-service` },
    { label: t('services.simCard'), href: `/${locale}/sim-card` },
  ];

  const helpLinks = [
    { label: t('help.faqs'), href: `/${locale}/faqs` },
    { label: t('help.customerCare'), href: `/${locale}/customer-care` },
    { label: t('help.safetyTrip'), href: `/${locale}/safety` },
    { label: t('help.privacyPolicy'), href: `/${locale}/privacy` },
    { label: t('help.termsOfUse'), href: `/${locale}/terms` },
  ];

  const socialLinks = [
    { icon: IconBrandFacebook, label: 'Facebook', href: '#' },
    { icon: IconBrandInstagram, label: 'Instagram', href: '#' },
    { icon: IconBrandTwitter, label: 'Twitter', href: '#' },
    { icon: IconBrandYoutube, label: 'Youtube', href: '#' },
    { icon: IconBrandPinterest, label: 'Pinterest', href: '#' },
  ];

  return (
    <Box component="footer" bg="ft.1" pt="xl" pb="md">
      <Container size="xl">
        <Grid gutter="xl">
          {/* Logo and Info Column */}
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
            <Stack gap="md">
              {/* Logo */}
              <Group gap="xs">
                <Box
                  w={40}
                  h={40}
                  style={{
                    position: 'relative',
                    borderRadius: '50%',
                    overflow: 'hidden',
                  }}
                >
                  <Image
                    src="/logo.jpg"
                    alt="Mewpae Logo"
                    fill
                    sizes="40px"
                    priority
                    style={{ objectFit: 'cover' }}
                  />
                </Box>
                <Text fw={700} size="lg">
                  玩转越Mewpae travel
                </Text>
              </Group>

              <Text size="sm" c="dimmed" style={{ lineHeight: 1.6 }}>
                {t('description')}
              </Text>

              {/* Contact Info */}
              <Stack gap="xs">
                <Text size="sm" c="dark">
                  <strong>E.</strong> info@mewpae.com
                </Text>
                <Text size="sm" c="dark">
                  <strong>P.</strong> (84) 123 456 789
                </Text>
              </Stack>
            </Stack>
          </Grid.Col>

          {/* Company Column */}
          <Grid.Col span={{ base: 6, sm: 6, md: 2 }}>
            <Stack gap="md">
              <Text fw={600} size="sm" tt="uppercase">
                {t('company.title')}
              </Text>
              <Stack gap="xs">
                {companyLinks.map((link) => (
                  <Anchor
                    key={link.href}
                    component={Link}
                    href={link.href}
                    size="sm"
                    c="dark"
                    style={{ textDecoration: 'none' }}
                    styles={{
                      root: {
                        '&:hover': {
                          color: '#0E2481',
                          textDecoration: 'underline',
                        },
                      },
                    }}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Stack>
            </Stack>
          </Grid.Col>

          {/* Services Column */}
          <Grid.Col span={{ base: 6, sm: 6, md: 2 }}>
            <Stack gap="md">
              <Text fw={600} size="sm" tt="uppercase">
                {t('services.title')}
              </Text>
              <Stack gap="xs">
                {serviceLinks.map((link) => (
                  <Anchor
                    key={link.href}
                    component={Link}
                    href={link.href}
                    size="sm"
                    c="dark"
                    style={{ textDecoration: 'none' }}
                    styles={{
                      root: {
                        '&:hover': {
                          color: '#0E2481',
                          textDecoration: 'underline',
                        },
                      },
                    }}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Stack>
            </Stack>
          </Grid.Col>

          {/* Need Help Column */}
          <Grid.Col span={{ base: 6, sm: 6, md: 2 }}>
            <Stack gap="md">
              <Text fw={600} size="sm" tt="uppercase">
                {t('help.title')}
              </Text>
              <Stack gap="xs">
                {helpLinks.map((link) => (
                  <Anchor
                    key={link.href}
                    component={Link}
                    href={link.href}
                    size="sm"
                    c="dark"
                    style={{ textDecoration: 'none' }}
                    styles={{
                      root: {
                        '&:hover': {
                          color: '#0E2481',
                          textDecoration: 'underline',
                        },
                      },
                    }}
                  >
                    {link.label}
                  </Anchor>
                ))}
              </Stack>
            </Stack>
          </Grid.Col>

          {/* Connect Column */}
          <Grid.Col span={{ base: 6, sm: 6, md: 3 }}>
            <Stack gap="md">
              <Text fw={600} size="sm" tt="uppercase">
                {t('connect.title')}
              </Text>
              <Stack gap="xs">
                {socialLinks.map((social) => (
                  <Anchor
                    key={social.label}
                    href={social.href}
                    size="sm"
                    c="dark"
                    style={{ textDecoration: 'none' }}
                    styles={{
                      root: {
                        '&:hover': {
                          color: 'var(--mantine-color-ft-5)',
                        },
                      },
                    }}
                  >
                    <Group gap="xs">
                      <social.icon size={18} />
                      <Text size="sm">{social.label}</Text>
                    </Group>
                  </Anchor>
                ))}
              </Stack>
            </Stack>
          </Grid.Col>
        </Grid>

        {/* Copyright */}
        <Divider my="xl" color="gray.2" />
        <Group justify="space-between" align="center">
          <Text size="sm" c="dimmed">
            © {CURRENT_YEAR} {t('copyright')}
          </Text>
        </Group>
      </Container>
    </Box>
  );
}
