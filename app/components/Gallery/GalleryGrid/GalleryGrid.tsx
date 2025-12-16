'use client';

import { Box, Button, Container, Grid, GridProps, SimpleGrid } from '@mantine/core';
import classes from './GalleryGrid.module.scss';
import { baseMediaURL } from '@/app/service/url';
import { fullscreenGallery } from '../FullScreenGallery';
import { IconCategory } from '@tabler/icons-react';
import { fullscreenMasonry } from '../FullscreenMasonryImageGrid';

interface Props extends Omit<GridProps, 'children'> {
  images: Array<string>;
}

const GalleryGrid = ({ images, ...props }: Props) => {
  const [firstImage, ...otherImages] = images;
  const _otherImages = otherImages.slice(0, 3);
  const openFullscreenMansonry = () => fullscreenMasonry.open({ images });
  return (
    <Container pos={'relative'} px={0} my={'0.5rem'}>
      <Grid
        gutter={5}
        mx={0}
        grow
        {...props}
        styles={{
          inner: {
            marginLeft: 0,
            marginRight: 0,
            height: '100%',
          },
        }}
      >
        <Grid.Col span={{ base: 9, sm: _otherImages.length > 3 ? 6 : 9 }}>
          <Box component={'div'} className={classes.imageWrapper}>
            <img
              src={firstImage}
              alt={firstImage.split('/')[firstImage.split('/').length - 1]}
              className={classes.image}
              onClick={() =>
                fullscreenGallery.open({
                  images,
                  initialSlide: 0,
                })
              }
            />
          </Box>
        </Grid.Col>
        {_otherImages.length > 0 && (
          <Grid.Col span={{ base: 3, sm: _otherImages.length > 3 ? 6 : 3 }}>
            <SimpleGrid
              cols={{ base: _otherImages.length > 3 ? 2 : 1, sm: 1 }}
              spacing={{ base: 5, sm: 'sm' }}
              className={classes.simpleGrid}
            >
              {_otherImages.map((image, index) => (
                <Box component={'div'} key={`${index}-${image}`} className={classes.imageWrapper}>
                  <img
                    src={image}
                    // sizes='23vw'
                    alt={image.split('/')[image.split('/').length - 1]}
                    className={classes.image}
                    onClick={() =>
                      fullscreenGallery.open({
                        images,
                        initialSlide: index + 1,
                      })
                    }
                  />
                </Box>
              ))}
            </SimpleGrid>
          </Grid.Col>
        )}
      </Grid>
      {images.length > 1 && (
        <Button
          component={'div'}
          leftSection={<IconCategory />}
          variant="default"
          pos={'absolute'}
          bottom={10}
          left={10}
          onClick={openFullscreenMansonry}
        >
          Toàn bộ hình ảnh
        </Button>
      )}
    </Container>
  );
};

export default GalleryGrid;
