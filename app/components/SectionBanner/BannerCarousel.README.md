# Banner Carousel Component (Mantine Carousel)

A beautiful, responsive carousel component for hero banners using Mantine's Carousel component with Embla Carousel under the hood.

## Features

- ✨ Smooth slide transitions
- 🔄 Auto-play with customizable interval
- 🎯 Navigation arrows (prev/next) with Embla Carousel
- 📍 Slide indicators/dots
- 🎨 Customizable text positioning (left, center, right)
- 📱 Fully responsive
- 🎬 Pause on interaction (drag, touch)
- 🖼️ Background image with overlay
- 🔘 Call-to-action buttons
- 👆 Touch/Swipe support (via Embla)
- ⌨️ Keyboard navigation support
- 🔁 Loop mode

## Usage

```tsx
import { BannerCarousel } from '@/app/components/BannerCarousel';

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

<BannerCarousel 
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

## Advantages over Custom Implementation

- **Built-in features**: Touch/swipe gestures, keyboard navigation
- **Better performance**: Optimized by Embla Carousel
- **Maintained**: Regular updates and bug fixes from Mantine team
- **Consistent**: Integrates seamlessly with Mantine design system
- **Less code**: Leverages existing carousel logic

## Alternative

For a lightweight custom implementation without Mantine Carousel dependency, see `BannerCarouselCustom.tsx`.
