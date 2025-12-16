'use client';

import { Carousel } from '@mantine/carousel';
import { Avatar, Box, Group, Paper, Stack, Text, useMantineTheme } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconStarFilled } from '@tabler/icons-react';
import classes from './CarouselReview.module.scss';

interface CardProps {
  image: string;
  name: string;
  review: string;
  destination: string;
  stars: number;
}

const Card = ({ image, name, review, destination, stars }: CardProps) => {
  const renderStars = Array.from({ length: stars || 5 }).map((_, index) => (
    <IconStarFilled key={index} size={16} color="#f7c948" />
  ));

  return (
    <Paper
      shadow="sm"
      p="lg"
      radius="md"
      withBorder
      className={classes.card}
      w="100%"
      style={{ boxSizing: 'border-box' }}
    >
      <Stack gap="sm">
        <Group gap={4}>{renderStars}</Group>
        <Text className={classes.quote} c="dimmed" style={{ wordBreak: 'break-word' }}>
          “{review}”
        </Text>
      </Stack>

      <Group gap="sm" mt="md">
        <Avatar src={image} radius="xl" size={38} />
        <Stack gap={2} className={classes.meta}>
          <Text fw={700} size="sm">
            {name}
          </Text>
          <Text size="xs" c="dimmed">
            {destination}
          </Text>
        </Stack>
      </Group>
    </Paper>
  );
};

const CarouselReview = ({ data, withControls = false, withIndicators = false, loop = true, duration = 1000 }: { data: CardProps[], withControls?: boolean, withIndicators?: boolean, loop?: boolean, duration?: number }) => {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const isXs = useMediaQuery('(max-width: 480px)');
  const slides = data.map((item: CardProps) => (
    <Carousel.Slide key={`${item.name}-${item.destination}`} >
      <Card {...item} />
    </Carousel.Slide>
  ));

  return (
    <Box bg="gray.0" px={20}>
      <Carousel
        slideSize={{ base: '100%', sm: '50%', md: '33.33%', lg: '25%' }}
        slideGap={{ base: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' }}
        emblaOptions={{ align: 'start', slidesToScroll: mobile ? 1 : 2, loop: loop, duration: duration }}
        withControls={withControls}
        withIndicators={withIndicators}
        styles={{
          container: {
            paddingBottom: 10,
            paddingTop: 10,
          },
        }}
      >
        {slides}
      </Carousel>
    </Box>
  );
};

export default CarouselReview;
