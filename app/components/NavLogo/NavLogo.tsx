import { Anchor, Group, Box, Text } from '@mantine/core';
import Link from 'next/link';
import Image from 'next/image';
import { type Locale } from '@/i18n';

interface NavLogoProps {
  currentLocale: Locale;
}

export function NavLogo({ currentLocale }: NavLogoProps) {
  return (
    <Anchor component={Link} href={`/${currentLocale}`} style={{ textDecoration: 'none' }}>
      <Group gap="sm">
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

        <Text size="xl" fw={700} c="dark">
          玩转越Mewpae travel
        </Text>
      </Group>
    </Anchor>
  );
}
