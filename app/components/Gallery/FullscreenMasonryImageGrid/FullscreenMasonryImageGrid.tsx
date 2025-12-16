import { ActionIcon, Box, Container, Group } from '@mantine/core';
import MasonryImageGrid from '../MasonryImageGrid/MasonryImageGrid';
import { IconArrowLeft } from '@tabler/icons-react';
import { modals } from '@mantine/modals';

interface Props {
  images: Array<string>;
}

const FullscreenMasonryImageGrid = ({ images }: Props) => {
  return (
    <Box p={10}>
      <Group justify="space-between" pos="sticky" top="1.625rem" style={{ zIndex: 1 }}>
        <ActionIcon onClick={() => modals.close('fullscreen-masonry')} radius="xl">
          <IconArrowLeft size={50} strokeWidth={2.5} />
        </ActionIcon>
      </Group>
      <Container size="md">
        <MasonryImageGrid images={images} />
      </Container>
    </Box>
  );
};
export default FullscreenMasonryImageGrid;
