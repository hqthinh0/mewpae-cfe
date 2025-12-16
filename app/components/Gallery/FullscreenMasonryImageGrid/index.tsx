import { modals } from '@mantine/modals';
import FullscreenMasonryImageGrid from './FullscreenMasonryImageGrid';

type ModalSettings = Parameters<typeof modals.open>[0];

interface OpenFullscreenMasonryProps extends Omit<ModalSettings, 'children'> {
  images: Array<string>;
}

const openFullscreenMasonry = ({ images, ...props }: OpenFullscreenMasonryProps) =>
  modals.open({
    ...props,
    children: <FullscreenMasonryImageGrid images={images} />,
    withCloseButton: false,
    modalId: 'fullscreen-masonry',
    fullScreen: true,
  });

export const fullscreenMasonry = {
  open: openFullscreenMasonry,
};
