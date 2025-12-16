'use client';

import { Box, Container, Stack, Title, Text, Group, Button } from '@mantine/core';
import {  useTranslations } from 'next-intl';

interface SectionVisaHeroProps {
  backgroundImage?: string;
  minHeight?: string;
}

export const SectionVisaHero = ({ 
  backgroundImage,
  minHeight = '500px'
}: SectionVisaHeroProps) => {
  const t = useTranslations('visa'); 

  return (
    <Box
      style={{
        position: 'relative',
        height: 'calc(100vh - var(--header-height, 80px))',
        minHeight: minHeight,
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    > 
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.3))',
        }}
      />
       
      <Container size="lg" style={{ position: 'relative', zIndex: 1 }}>
        <Stack align="center" gap="xl">
          <Box
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '8px 24px',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <Text size="sm" fw={600} c="white" tt="uppercase" style={{ letterSpacing: '1px' }}>
              {t('pageVisa.hero.badge')}
            </Text>
          </Box> 
          <Title
            order={1}
            size="3.5rem"
            fw={700}
            c="white"
            ta="center"
            style={{
              lineHeight: 1.2,
              maxWidth: '900px',
              textShadow: '0 2px 20px rgba(0, 0, 0, 0.3)',
            }}
          >
            {t('pageVisa.hero.title')}
          </Title>
 
          <Text
            size="lg"
            c="white"
            ta="center"
            maw={800}
            style={{
              lineHeight: 1.6,
              textShadow: '0 1px 10px rgba(0, 0, 0, 0.3)',
            }}
          >
            {t('pageVisa.hero.description')}
          </Text>
 
          <Group gap="md" mt="md">
            <Button
              size="lg"
              radius="md"
              color="cyan"
              style={{
                background: '#06b6d4',
                fontSize: '16px',
                fontWeight: 600,
                padding: '12px 32px',
                height: 'auto',
              }}
              component="a"
            //   href={`/${locale}/contact`}
            >
              {t('pageVisa.hero.consultButton')}
            </Button>
            
            <Button
              size="lg"
              radius="md"
              variant="default"
              style={{
                background: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: 'white',
                fontSize: '16px',
                fontWeight: 600,
                padding: '12px 32px',
                height: 'auto',
              }}
              component="a"
            //   href="#pricing"
            >
              {t('pageVisa.hero.viewPriceButton')}
            </Button>
          </Group>
        </Stack>
      </Container>
    </Box>
  );
};

