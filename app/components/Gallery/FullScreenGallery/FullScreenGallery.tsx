'use client';

import { Carousel } from '@mantine/carousel';
import { Box, Center, Image } from '@mantine/core';
import { useState, useEffect } from 'react';
import type { EmblaCarouselType } from 'embla-carousel';
import classes from './FullScreenGallery.module.scss';
import FullScreenGalleryControls from './FullScreenGalleryControls';
import { useDidUpdate } from '@mantine/hooks';
import { baseMediaURL } from '@/app/service/url';
import cx from 'clsx';

interface Props {
  images: Array<string>;
  initialSlide?: number;
}

const FullscreenGallery = ({ images, initialSlide = 0 }: Props) => {
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [emblaThumb, setEmblaThumb] = useState<EmblaCarouselType | null>(null);

  const [activeSlide, setActiveSlide] = useState(initialSlide);

  // Animation offset effect - custom implementation
  useEffect(() => {
    if (!embla) return;
    embla.reInit();
  }, [embla]);

  useEffect(() => {
    if (!emblaThumb) return;
    emblaThumb.reInit();
  }, [emblaThumb]);

  useDidUpdate(() => {
    embla?.scrollTo(activeSlide);
    emblaThumb?.scrollTo(activeSlide);
  }, [activeSlide, embla, emblaThumb]);

  return (
    <Box bg="#000">
      <Center pos="relative" p={10} style={{ zIndex: 999 }}>
        <FullScreenGalleryControls
          image={images[activeSlide]}
          pos="absolute"
          top={0}
          w={{ base: '100%', md: '70%' }}
          aria-label="gallery controls"
        />
        <Carousel
          w={{ base: '100%', md: '70%' }}
          getEmblaApi={setEmbla}
          controlsOffset="xs"
          controlSize={40}
          slideGap="xs"
          height="calc(100dvh - 20px)"
          initialSlide={initialSlide}
          emblaOptions={{ loop: true }}
          classNames={{
            slide: classes.slide,
            control: classes.control,
          }}
          onSlideChange={setActiveSlide}
          aria-label="gallery"
        >
          {images.map((image, index) => (
            <Carousel.Slide key={`${image}-${index}}`}>
              <Image
                // src={`${baseMediaURL}/${image}`}
                src={image}
                alt="image"
                fit={'contain'}
                classNames={{
                  root: classes.image,
                }}
              />
            </Carousel.Slide>
          ))}
        </Carousel>
        <Carousel
          withControls={false}
          slideSize="5rem"
          emblaOptions={{ dragFree: true }}
          classNames={{
            slide: cx(classes.slide, classes.thumbSlide),
            root: classes.thumbRoot,
          }}
          getEmblaApi={setEmblaThumb}
          aria-label="gallery thumb"
        >
          {images.map((image, index) => (
            <Carousel.Slide
              key={`${image}-${index}}`}
              onClick={() => setActiveSlide(index)}
              h={100}
            >
              <Image
                // src={`${baseMediaURL}/${image}`}
                src={image}
                alt="image"
                fit="cover"
                height={50}
                className={cx(classes.thumbImg, {
                  [classes.thumbImgActive]: index === activeSlide,
                })}
              />
            </Carousel.Slide>
          ))}
        </Carousel>
      </Center>
    </Box>
  );
};
export default FullscreenGallery;
