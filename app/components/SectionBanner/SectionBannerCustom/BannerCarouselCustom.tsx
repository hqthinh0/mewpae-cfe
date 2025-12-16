'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  ActionIcon,
} from '@mantine/core';
import {
  IconChevronLeft,
  IconChevronRight,
} from '@tabler/icons-react';
import Link from 'next/link';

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

interface BannerCarouselCustomProps {
  slides: BannerSlide[];
  autoplay?: boolean;
  autoplayInterval?: number;
  height?: number | string;
}

export function BannerCarouselCustom({
  slides,
  autoplay = true,
  autoplayInterval = 5000,
  height = 600,
}: BannerCarouselCustomProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Autoplay effect
  useEffect(() => {
    if (!autoplay || isHovering) return;

    const interval = setInterval(goToNext, autoplayInterval);
    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, goToNext, isHovering]);

  if (!slides || slides.length === 0) {
    return null;
  }

  const currentSlide = slides[currentIndex];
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
    <Box
      style={{
        position: 'relative',
        width: '100%',
        height,
        overflow: 'hidden',
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Slides */}
      <Box
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
        }}
      >
        {slides.map((slide, index) => (
          <Box
            key={slide.id}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: index === currentIndex ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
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
                  transform: index === currentIndex ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'transform 0.8s ease-in-out',
                  transitionDelay: index === currentIndex ? '0.3s' : '0s',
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
        ))}
      </Box>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <ActionIcon
            size={50}
            radius="xl"
            variant="white"
            color="rgba(255, 255, 255, 0.9)"
            onClick={goToPrev}
            style={{
              position: 'absolute',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              opacity: isHovering ? 1 : 0.7,
              transition: 'opacity 0.3s ease',
              zIndex: 10,
            }}
          >
            <IconChevronLeft size={28} color="black" />
          </ActionIcon>

          <ActionIcon
            size={50}
            radius="xl"
            variant="white"
            color="rgba(255, 255, 255, 0.9)"
            onClick={goToNext}
            style={{
              position: 'absolute',
              right: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              opacity: isHovering ? 1 : 0.7,
              transition: 'opacity 0.3s ease',
              zIndex: 10,
            }}
          >
            <IconChevronRight size={28} color="black" />
          </ActionIcon>
        </>
      )}

      {/* Indicators */}
      {slides.length > 1 && (
        <Group
          gap="xs"
          justify="center"
          style={{
            position: 'absolute',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
          }}
        >
          {slides.map((slide, index) => (
            <Box
              key={slide.id}
              onClick={() => goToSlide(index)}
              style={{
                width: index === currentIndex ? 40 : 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: index === currentIndex 
                  ? 'white' 
                  : 'rgba(255, 255, 255, 0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </Group>
      )}
    </Box>
  );
}

