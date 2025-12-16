'use client';

import {
  Container,
  Title,
  Text,
  SimpleGrid,
  Box,
  Stack,
  Group,
} from '@mantine/core';
import { IconSparkles } from '@tabler/icons-react';
import { useMediaQuery } from '@mantine/hooks';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface WhyTravelProps {
  sectionTitle: string;
  mainHeading: string;
  description: string[];
  features: Feature[];
}

// Decorative wave pattern
function WavePattern() {
  return (
    <Box
      style={{
        position: 'absolute',
        right: 0,
        top: '20%',
        opacity: 0.3,
        display: 'none',
      }}
      hiddenFrom="xs"
      visibleFrom="md"
    >
      <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
        <path
          d="M0 10 Q 15 0, 30 10 T 60 10 T 90 10 T 120 10"
          stroke="#0E2481"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 25 Q 15 15, 30 25 T 60 25 T 90 25 T 120 25"
          stroke="#0E2481"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 40 Q 15 30, 30 40 T 60 40 T 90 40 T 120 40"
          stroke="#0E2481"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 55 Q 15 45, 30 55 T 60 55 T 90 55 T 120 55"
          stroke="#0E2481"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </Box>
  );
}

// Feature card with decorative icon
function FeatureCard({
  icon,
  title,
  description,
  isSm,
}: Feature & { isSm: boolean }) {
  return (
    <Box
      p="xl"
      bg="#F0F4F8"
      style={{
        borderRadius: 12,
        position: 'relative',
        overflow: 'hidden',
        minHeight: isSm ? 160 : 180,
        padding: isSm
          ? 'var(--mantine-spacing-md)'
          : 'var(--mantine-spacing-xl)',
      }}
    >
      <Stack gap="sm">
        <Title
          order={4}
          size={isSm ? 'md' : 'h5'}
          fw={600}
          style={{
            lineHeight: 1.3,
          }}
        >
          {title}
        </Title>
        <Text
          size={isSm ? 'xs' : 'sm'}
          c="dimmed"
          style={{
            lineHeight: 1.6,
          }}
        >
          {description}
        </Text>
      </Stack>

      {/* Decorative icon in bottom right */}
      <Box
        style={{
          position: 'absolute',
          bottom: 12,
          right: 12,
          opacity: 0.15,
          fontSize: 50,
        }}
      >
        {icon}
      </Box>
    </Box>
  );
}

export function WhyTravel({
  sectionTitle,
  mainHeading,
  description,
  features,
}: WhyTravelProps) {
  const isMd = useMediaQuery('(max-width: 62em)');
  const isSm = useMediaQuery('(max-width: 48em)');
  const sectionPadding = isSm ? 40 : isMd ? 60 : 80;
  const containerPadding = isSm
    ? 'var(--mantine-spacing-md)'
    : isMd
      ? 'var(--mantine-spacing-lg)'
      : 'var(--mantine-spacing-xl)';

  return (
    <Box
      py={sectionPadding}
      style={{
        position: 'relative',
        paddingTop: sectionPadding,
        paddingBottom: sectionPadding,
      }}
    >
      <Container
        size="xl"
        style={{
          paddingLeft: containerPadding,
          paddingRight: containerPadding,
        }}
      >
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
          {/* Left side - Text content */}
          <Box style={{ position: 'relative' }}>
            <Stack gap={isMd ? 'lg' : 'xl'}>
              {/* Section title with icon */}
              <Group gap="xs">
                <IconSparkles size={20} color="#0E2481" />
                <Text
                  size="sm"
                  fw={600}
                  tt="uppercase"
                  c="dark"
                  style={{ letterSpacing: '0.5px' }}
                >
                  {sectionTitle}
                </Text>
              </Group>

              {/* Main heading */}
              <Title
                order={2}
                size={isSm ? 'h2' : 'h1'}
                fw={700}
                style={{
                  lineHeight: 1.3,
                }}
              >
                {mainHeading}
              </Title>

              {/* Description paragraphs */}
              <Stack gap={isMd ? 'sm' : 'md'}>
                {description.map((text, index) => (
                  <Text
                    key={index}
                    size={isMd ? 'sm' : 'md'}
                    c="dimmed"
                    style={{
                      lineHeight: 1.8,
                    }}
                  >
                    {text}
                  </Text>
                ))}
              </Stack>
            </Stack>

            {/* Decorative wave pattern */}
            <WavePattern />
          </Box>

          {/* Right side - Feature grid (empty space in design) */}
          <Box />
        </SimpleGrid>

        {/* Feature cards below */}
        <SimpleGrid
          cols={{ base: 1, sm: 2, lg: 4 }}
          spacing={isSm ? 'md' : 'lg'}
          mt={isSm ? 40 : isMd ? 50 : 60}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} isSm={!!isSm} />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
