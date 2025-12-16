import { Box, Container, Stack, Title, Text, Group, Button } from '@mantine/core';
import Link from 'next/link';
import { type Locale } from '@/i18n';

export interface SectionCTAProps {
  /** Translation function from next-intl */
  t: (key: string) => string;
  /** Current locale */
  locale: Locale;
  /** Background color (default: #2cacee) */
  backgroundColor?: string;
  /** Custom padding (default: { base: 60, md: 80 }) */
  padding?: { base: number; md: number };
  /** Title order (default: 2) */
  titleOrder?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function SectionCTA({
  t,
  locale,
  backgroundColor = '#2cacee',
  padding = { base: 60, md: 80 },
  titleOrder = 2,
}: SectionCTAProps) {
  return (
    <Box py={padding} bg={backgroundColor}>
      <Container size="xl">
        <Stack gap="xl" align="center" ta="center">
          <Title
            order={titleOrder}
            size="h1"
            fw={900}
            c="white"
            style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)' }}
          >
            {t('cta.title')}
          </Title>
          <Text size="lg" c="white" maw={672} style={{ opacity: 0.9 }}>
            {t('cta.description')}
          </Text>
          <Group gap="md" justify="center">
            <Link href={`/${locale}/contact`} style={{ textDecoration: 'none' }}>
              <Button
                size="lg"
                variant="filled"
                color="white"
                c="#2cacee"
                fw={700}
                radius="md"
                style={{
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                }}
              >
                {t('cta.contactButton')}
              </Button>
            </Link>
            <Link href={`/${locale}`} style={{ textDecoration: 'none' }}>
              <Button
                size="lg"
                variant="outline"
                color="white"
                fw={700}
                radius="md"
                styles={{
                  root: {
                    borderColor: 'rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(16,28,34,0.2)',
                    '&:hover': {
                      backgroundColor: 'rgba(16,28,34,0.3)',
                    },
                  },
                }}
              >
                {t('cta.toursButton')}
              </Button>
            </Link>
          </Group>
        </Stack>
      </Container>
    </Box>
  );
}
