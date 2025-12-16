import { Box, BoxProps } from '@mantine/core';
import { Masonry } from 'masonic';
import MasonryImageGridItem from './MasonryImageGridItem';
import { fullscreenGallery } from '../FullScreenGallery';
import { baseMediaURL } from '@/app/service/url';

interface Props extends BoxProps {
  images: Array<string>;
}

const MasonryImageGrid = ({ images, ...props }: Props) => {
  return (
    <Box {...props}>
      <Masonry
        items={images.map((item) => ({
          // url: `${baseMediaURL}/${item}`,
          url: item,
        }))}
        render={({ data, index }) => (
          <MasonryImageGridItem
            data={data}
            onClick={() => fullscreenGallery.open({ images, initialSlide: index })}
          />
        )}
        itemKey={({ url }, index) => `${index}-${url}`}
        rowGutter={10}
        columnGutter={10}
        maxColumnCount={3}
        // tắt virtualization
        overscanBy={Infinity}
      />
    </Box>
  );
};

export default MasonryImageGrid;
