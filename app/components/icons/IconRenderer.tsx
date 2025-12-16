'use client';

import React from 'react';
import { IconProps } from '@tabler/icons-react';
import {
  IconBadge,
  IconBuilding,
  IconCar,
  IconPlane,
  IconMapPin,
  IconEye,
  IconUsers,
  IconHeart,
} from '@tabler/icons-react';

// Icon mapping - all icons must be defined here in the Client Component
const iconMap: Record<string, React.ComponentType<IconProps>> = {
  badge: IconBadge,
  building: IconBuilding,
  car: IconCar,
  plane: IconPlane,
  mapPin: IconMapPin,
  eye: IconEye,
  users: IconUsers,
  heart: IconHeart,
};

export interface IconRendererProps extends IconProps {
  /** Icon name (string identifier) - must match a key in iconMap */
  name: string;
}

export const IconRenderer: React.FC<IconRendererProps> = ({ name, ...iconProps }) => {
  const Icon = iconMap[name];
  
  if (!Icon) {
    console.warn(`Icon "${name}" not found in iconMap. Available icons: ${Object.keys(iconMap).join(', ')}`);
    return null;
  }

  return <Icon {...iconProps} />;
};

