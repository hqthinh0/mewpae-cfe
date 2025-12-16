'use client';
import { Carousel } from '@mantine/carousel';
import { Container, Title, Box, useMantineTheme, Divider, Stack } from '@mantine/core';
import TourCardItem from '../Card/TourCardItem/TourCardItem';
import { useMediaQuery } from '@mantine/hooks';

interface TourCard {
  id: number;
  title: string;
  subtitle: string;
  price?: string;
  image: string;
  badgeColor: string;
  destinations?: string[];
}

interface TourCardRowProps {
  sectionTitle?: string;
  tours: TourCard[];
}

export function SectionTourCardRow({ sectionTitle, tours }: TourCardRowProps) {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const slides = tours?.map((item) => (
    <Carousel.Slide key={item.title}>
      <TourCardItem {...item} />
    </Carousel.Slide>
  ));

  return (
    <Container size="xl" py={20}>
      <Stack>
        {sectionTitle && (
          <Title order={2} size="h1" fw={700} style={{ lineHeight: 1.3 }}>
            {sectionTitle}
          </Title>
        )}
        <Carousel
          slideSize={{ base: '100%', sm: '50%', md: '33.33%', lg: '25%' }}
          slideGap={{ base: 20, sm: 20, md: 20, lg: 20 }}
          emblaOptions={{ align: 'start', slidesToScroll: mobile ? 1 : 2 }}
        >
          {slides}
        </Carousel>
      </Stack>
    </Container>
  );
}
