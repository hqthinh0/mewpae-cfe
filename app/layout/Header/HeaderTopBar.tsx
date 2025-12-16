'use client';

import { Box, Container, Group, Anchor } from '@mantine/core';
import { FacebookIcon, TikTokIcon } from '@/app/components/icons';
import { LanguageMenu } from '@/app/components/LanguageMenu/LanguageMenu';

export function HeaderTopBar() {
  return (
    <Box
      bg="#38b0ef"
      visibleFrom="md"
      style={{
        borderBottom: '1px solid #38b0ef',
      }}
    >
      <Container size="xl">
        <Group h={36} justify="flex-end" gap="md">
          {/* Social Links */}
          <Group gap="sm">
            <Anchor
              href="https://facebook.com"
              target="_blank"
              c="dimmed"
              style={{
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.2s',
              }}
            >
              <FacebookIcon size={16} color="white" />
            </Anchor>
            <Anchor
              href="https://tiktok.com"
              target="_blank"
              c="dimmed"
              style={{
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.2s',
              }}
            >
              <TikTokIcon size={16} color="white" />
            </Anchor>
          </Group>

          {/* Language Selector */}
          <LanguageMenu variant="desktop" />
        </Group>
      </Container>
    </Box>
  );
}
