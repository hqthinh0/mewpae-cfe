'use client';

import { useEffect, useRef } from 'react';
import { Carousel } from '@mantine/carousel';
import type { EmblaCarouselType } from 'embla-carousel';
import {
  Box,
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
} from '@mantine/core';
import Link from 'next/link';
import classes from './BannerCarousel.module.scss';

export interface BannerSlide {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  textPosition?: 'left' | 'center' | 'right';
}

interface BannerCarouselProps {
  slides: BannerSlide[];
  autoplay?: boolean;
  autoplayInterval?: number;
  height?: number | string;
}

export function BannerCarousel({
  slides,
  autoplay = true,
  autoplayInterval = 5000,
  height = 600,
}: BannerCarouselProps) {
  const emblaRef = useRef<EmblaCarouselType | null>(null);

  // Custom autoplay implementation
  useEffect(() => {
    if (!autoplay || !emblaRef.current) return;

    const embla = emblaRef.current;
    let intervalId: NodeJS.Timeout;

    const startAutoplay = () => {
      intervalId = setInterval(() => {
        if (embla.canScrollNext()) {
          embla.scrollNext();
        } else {
          embla.scrollTo(0);
        }
      }, autoplayInterval);
    };

    const stopAutoplay = () => {
      if (intervalId) clearInterval(intervalId);
    };

    // Start autoplay
    startAutoplay();

    // Stop on interaction
    embla.on('pointerDown', stopAutoplay);

    return () => {
      stopAutoplay();
      embla.off('pointerDown', stopAutoplay);
    };
  }, [autoplay, autoplayInterval]);

  if (!slides || slides.length === 0) {
    return null;
  }

  const getTextAlign = (position?: string) => {
    switch (position) {
      case 'center':
        return 'center';
      case 'right':
        return 'right';
      default:
        return 'left';
    }
  };

  const getJustify = (position?: string) => {
    switch (position) {
      case 'center':
        return 'center';
      case 'right':
        return 'flex-end';
      default:
        return 'flex-start';
    }
  };

  return (
    <Carousel
      withIndicators
      height={height}
      withControls={slides.length > 1}
      slideSize="100%"
      slideGap={0}
      emblaOptions={{
        loop: true,
        align: 'start',
      }}
      getEmblaApi={(embla) => {
        emblaRef.current = embla;
      }}
      classNames={{
        control: classes.control,
        indicator: classes.indicator,
      }}
      styles={{
        root: {
          position: 'relative',
        },
        viewport: {
          height: '100%',
        },
        container: {
          height: '100%',
        },
        slide: {
          height: '100%',
        },
        control: {
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          border: 'none',
          color: 'black',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
        },
        indicator: {
          width: '12px',
          height: '12px',
          transition: 'width 250ms ease',
          backgroundColor: 'rgba(255, 255, 255, 0.5)',
        },
        indicators: {
          bottom: '30px',
          gap: '8px',
        },
      }}
    >
      {slides.map((slide) => (
        <Carousel.Slide key={slide.id}>
          <Box
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <Container
              size="xl"
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: getJustify(slide.textPosition),
              }}
            >
              <Stack
                gap="lg"
                style={{
                  maxWidth: 600,
                  textAlign: getTextAlign(slide.textPosition),
                }}
              >
                {slide.subtitle && (
                  <Text
                    size="lg"
                    fw={600}
                    c="white"
                    tt="uppercase"
                    style={{ letterSpacing: '2px' }}
                  >
                    {slide.subtitle}
                  </Text>
                )}
                <Title
                  order={1}
                  size="3.5rem"
                  fw={700}
                  c="white"
                  style={{ lineHeight: 1.2 }}
                >
                  {slide.title}
                </Title>
                {slide.description && (
                  <Text size="lg" c="white" style={{ lineHeight: 1.8 }}>
                    {slide.description}
                  </Text>
                )}
                {slide.ctaText && slide.ctaLink && (
                  <Group justify={getJustify(slide.textPosition)}>
                    <Button
                      component={Link}
                      href={slide.ctaLink}
                      size="lg"
                      color="ft"
                      variant="filled"
                      radius="md"
                      style={{
                        fontSize: '1.1rem',
                        padding: '1.5rem 3rem',
                      }}
                    >
                      {slide.ctaText}
                    </Button>
                  </Group>
                )}
              </Stack>
            </Container>
          </Box>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
