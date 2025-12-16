# Banner Carousel Custom Component

A custom-built carousel component for hero banners with manual fade transitions and autoplay functionality.

## Features

- ✨ Smooth fade transitions (custom CSS)
- 🔄 Auto-play with customizable interval
- 🎯 Custom navigation arrows (prev/next)
- 📍 Custom slide indicators/dots
- 🎨 Customizable text positioning (left, center, right)
- 📱 Fully responsive
- 🎬 Pause on hover
- 🖼️ Background image with overlay
- 🔘 Call-to-action buttons
- 🪶 Lightweight (no carousel library dependency)

## Usage

```tsx
import { BannerCarouselCustom } from '@/app/components/BannerCarouselCustom';

const slides = [
  {
    id: '1',
    image: 'https://example.com/image1.jpg',
    subtitle: 'DISCOVER',
    title: 'Amazing Destinations',
    description: 'Explore the world with us',
    ctaText: 'Book Now',
    ctaLink: '/contact',
    textPosition: 'left', // 'left' | 'center' | 'right'
  },
  // ... more slides
];

<BannerCarouselCustom 
  slides={slides}
  autoplay={true}
  autoplayInterval={5000}
  height={600}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `slides` | `BannerSlide[]` | required | Array of slide objects |
| `autoplay` | `boolean` | `true` | Enable/disable autoplay |
| `autoplayInterval` | `number` | `5000` | Interval between slides (ms) |
| `height` | `number \| string` | `600` | Carousel height |

## BannerSlide Interface

```typescript
interface BannerSlide {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  textPosition?: 'left' | 'center' | 'right';
}
```

## Advantages

- **Zero dependencies**: No carousel library needed
- **Full control**: Complete control over animations and behavior
- **Lightweight**: Smaller bundle size
- **Simple**: Easy to understand and modify

## Disadvantages

- **No touch/swipe**: Doesn't support touch gestures on mobile
- **No keyboard navigation**: Arrow keys don't work
- **Manual maintenance**: You need to maintain the code yourself

## Alternative

For a full-featured implementation with touch support and keyboard navigation, see `BannerCarousel.tsx` which uses Mantine Carousel.

