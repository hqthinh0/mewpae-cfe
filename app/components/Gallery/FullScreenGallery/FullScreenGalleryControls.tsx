import { ActionIcon, Group, GroupProps } from '@mantine/core';
import { modals } from '@mantine/modals';
import { IconDownload, IconExternalLink, IconX } from '@tabler/icons-react';
import fileSaver from 'file-saver';
import classes from './FullScreenGalleryControls.module.scss';

interface Props extends GroupProps {
  image: string;
}

const FullscreenGalleryControls = ({ image, ...props }: Props) => {
  const download = () => {
    fileSaver.saveAs(image);
  };

  return (
    <Group justify="space-between" align="center" style={{ zIndex: 1, padding: 20 }} {...props}>
      <ActionIcon
        onClick={() => modals.close('fullscreen-gallery')}
        className={classes.actionIcon}
        title="Close"
        size={'lg'}
      >
        <IconX />
      </ActionIcon>
      <Group gap="xs">
        <ActionIcon
          component="a"
          href={image}
          target="_blank"
          className={classes.actionIcon}
          title="Open in new tab"
          size={'lg'}
        >
          <IconExternalLink />
        </ActionIcon>
        <ActionIcon className={classes.actionIcon} onClick={download} title="Download" size={'lg'}>
          <IconDownload />
        </ActionIcon>
      </Group>
    </Group>
  );
};
export default FullscreenGalleryControls;
