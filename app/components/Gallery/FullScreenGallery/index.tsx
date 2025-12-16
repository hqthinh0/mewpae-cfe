import { modals } from '@mantine/modals';
import FullScreenGallery from './FullScreenGallery';

type ModalSettings = Parameters<typeof modals.open>[0];

interface OpenFullscreenGalleryProps extends Omit<ModalSettings, 'children'> {
  images: Array<string>;
  initialSlide?: number;
}

const openFullscreenGallery = ({ images, initialSlide, ...props }: OpenFullscreenGalleryProps) =>
  modals.open({
    ...props,
    children: <FullScreenGallery images={images} initialSlide={initialSlide} />,
    withCloseButton: false,
    modalId: 'fullscreen-gallery',
    fullScreen: true,
    padding: 0,
    withinPortal: true,
    styles: {
      content: {
        height: '100dvh !important',
      },
    },
  });

export const fullscreenGallery = {
  open: openFullscreenGallery,
};
