'use client';

import React from 'react';
import { Card, Stack, Text, Center } from '@mantine/core';
import { IconRenderer } from '@/app/components/icons/IconRenderer';
import styles from './IconContentCard.module.scss';

// Simple utility to merge class names
const cn = (...classes: (string | undefined | false | null)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export interface IconContentCardProps {
  /** Icon name (string identifier) - must match a key in iconMap */
  icon: string;
  /** Title text */
  title: string;
  /** Description text */
  description: string;
  /** Additional CSS class name */
  className?: string;
  /** Icon color (default: light blue #63a5ff) */
  iconColor?: string;
  /** Icon size in pixels (default: 48) */
  iconSize?: number;
  /** Icon wrapper background color (for circle/square background) */
  iconBackgroundColor?: string;
  /** Icon wrapper size in pixels (default: undefined, uses iconSize + padding) */
  iconWrapperSize?: number;
  /** Icon wrapper shape: 'circle' | 'square' | 'none' (default: 'none') */
  iconWrapperShape?: 'circle' | 'square' | 'none';
  /** Card variant style */
  variant?: 'default' | 'outlined' | 'filled' | 'minimal';
  /** Custom shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  /** Padding size */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Border radius */
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Show border */
  withBorder?: boolean;
  /** Title font weight */
  titleWeight?: 400 | 500 | 600 | 700;
  /** Title font size */
  titleSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Description font size */
  descriptionSize?: 'xs' | 'sm' | 'md' | 'lg';
  /** Text color for title */
  titleColor?: string;
  /** Text color for description */
  descriptionColor?: string;
  /** Custom hover transform (e.g., 'translateY(-4px)') */
  hoverTransform?: string;
  /** Custom hover shadow */
  hoverShadow?: string;
  /** Click handler */
  onClick?: () => void;
  /** Max width for card */
  maw?: number | string;
  /** Custom styles */
  style?: React.CSSProperties;
}

const IconContentCard: React.FC<IconContentCardProps> = ({
  icon: iconName,
  title,
  description,
  className,
  iconColor = '#63a5ff',
  iconSize = 48,
  iconBackgroundColor,
  iconWrapperSize,
  iconWrapperShape = 'none',
  variant = 'default',
  shadow = 'sm',
  padding = 'lg',
  radius = 'md',
  withBorder = false,
  titleWeight = 700,
  titleSize = 'md',
  descriptionSize = 'sm',
  titleColor,
  descriptionColor,
  hoverTransform,
  hoverShadow,
  onClick,
  maw,
  style,
}) => {
  const cardClasses = cn(
    styles.card,
    styles[`variant-${variant}`],
    onClick && styles.clickable,
    className
  );

  const iconWrapperStyle: React.CSSProperties = {
    ...(iconBackgroundColor && {
      backgroundColor: iconBackgroundColor,
    }),
    ...(iconWrapperSize && {
      width: iconWrapperSize,
      height: iconWrapperSize,
    }),
    ...(iconWrapperShape === 'circle' && {
      borderRadius: '50%',
    }),
    ...(iconWrapperShape === 'square' && {
      borderRadius: '8px',
    }),
  };

  const cardStyle: React.CSSProperties = {
    height: '100%',
    ...(maw && { maxWidth: typeof maw === 'number' ? `${maw}px` : maw }),
    ...style,
  };

  const cardStyles =
    hoverTransform || hoverShadow
      ? {
          root: {
            transition: 'all 0.3s ease',
            '&:hover': {
              ...(hoverTransform && { transform: hoverTransform }),
              ...(hoverShadow && { boxShadow: hoverShadow }),
            },
          },
        }
      : undefined;

  const IconWrapper = iconWrapperShape !== 'none' && iconBackgroundColor ? Center : 'div';

  return (
    <Card
      className={cardClasses}
      shadow={shadow}
      padding={padding}
      radius={radius}
      withBorder={withBorder}
      onClick={onClick}
      style={cardStyle}
      styles={cardStyles}
    >
      <Stack gap="md" align="flex-start">
        {/* Icon */}
        {IconWrapper === Center ? (
          <Center
            w={iconWrapperSize || iconSize + 16}
            h={iconWrapperSize || iconSize + 16}
            style={iconWrapperStyle}
          >
            <IconRenderer name={iconName} size={iconSize} color={iconColor} stroke={1.5} />
          </Center>
        ) : (
          <div className={styles.iconWrapper} style={iconWrapperStyle}>
            <IconRenderer name={iconName} size={iconSize} color={iconColor} stroke={1.5} />
          </div>
        )}

        {/* Title */}
        <Text fw={titleWeight} size={titleSize} c={titleColor || 'dark'} className={styles.title}>
          {title}
        </Text>

        {/* Description */}
        <Text
          size={descriptionSize}
          c={descriptionColor || 'dimmed'}
          className={styles.description}
          style={{ lineHeight: 1.6 }}
        >
          {description}
        </Text>
      </Stack>
    </Card>
  );
};

export default IconContentCard;
