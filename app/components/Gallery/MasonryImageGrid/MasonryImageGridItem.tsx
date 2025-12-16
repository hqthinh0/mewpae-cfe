import { Image, ImageProps } from '@mantine/core';
import classes from './MasonryImageGridItem.module.scss';

interface Props extends ImageProps {
  data: {
    url: string;
  };
  onClick: () => void;
}

const MansoryImageGridItem = ({ data, ...props }: Props) => {
  return (
    <Image
      src={data.url}
      alt="image"
      fallbackSrc="https://placehold.co/600x400"
      className={classes.image}
      {...props}
    />
  );
};

export default MansoryImageGridItem;
