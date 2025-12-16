'use client';

import { Paper, Title, Text, Stack, Box, Anchor } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';
import { type Locale } from '@/i18n';

interface TourCardItemProps {
  id: number;
  title: string;
  subtitle: string;
  price?: string;
  image: string;
  badgeColor: string;
  destinations?: string[];
}

const TourCardItem = ({ id, title, subtitle, image }: TourCardItemProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('header');
  return (
    <Paper
      shadow="md"
      p="sm"
      radius="md"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',

        position: 'relative',
        minHeight: 250,
        overflow: 'hidden',
      }}
    >
      {/* Rotated rectangle showing corner */}
      <Box
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-40%',
          width: '80%',
          height: '140%',
          backgroundColor: 'rgba(30, 30, 30, 0.85)',
          transform: 'rotate(-45deg)',
          transformOrigin: 'center',
          zIndex: 1,
        }}
      />

      {/* Text content on top of rotated box */}
      <Box
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '2rem 1.5rem',
        }}
      >
        <Stack gap={8}>
          <Title
            order={2}
            style={{
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 700,
              lineHeight: 1.3,
            }}
          >
            {title}
          </Title>
          <Box style={{ height: 2, width: 45, backgroundColor: '#FFF' }} />
          <Stack gap={4}>
            {subtitle.split('\n').map((line, index) => (
              <Text
                key={index}
                style={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                }}
              >
                {line}
              </Text>
            ))}
          </Stack>
        </Stack>
      </Box>

      {/* Button at bottom right */}
      <Box
        style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          zIndex: 3,
        }}
      >
        <Anchor
          href={`/${locale}/tours/${id}`}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid white',
            borderRadius: '20px',
            padding: '8px 18px',
            color: 'white',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.875rem',
            whiteSpace: 'nowrap',
            backdropFilter: 'blur(4px)',
          }}
        >
          {t('viewDetails')}
          <IconChevronRight size={16} />
        </Anchor>
      </Box>
    </Paper>
  );
};

export default TourCardItem;
