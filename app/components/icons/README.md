# Icon Components

Reusable SVG icon components for social media and country flags.

## 📦 Components

### Social Media Icons

**Available Icons:**
- `FacebookIcon`
- `TikTokIcon`
- `InstagramIcon`
- `YoutubeIcon`
- `TwitterIcon`
- `LinkedInIcon`

**Props:**
```typescript
interface SocialIconProps {
  size?: number;        // Size in pixels (default: 24)
  className?: string;   // Additional CSS classes
}
```

**Usage:**
```tsx
import { FacebookIcon, TikTokIcon, InstagramIcon } from '@/app/components/icons';

// Basic usage
<FacebookIcon />

// Custom size
<FacebookIcon size={32} />

// With styling
<FacebookIcon size={20} className="text-blue-600 hover:text-blue-800" />

// All icons
import { SocialIcons } from '@/app/components/icons';
<SocialIcons.Facebook size={24} />
<SocialIcons.TikTok size={24} />
```

---

### Country Flag Icons

**Available Flags:**
- `VietnamFlag` - 🇻🇳
- `ChinaFlag` - 🇨🇳 (Simplified)
- `TaiwanFlag` - 🇹🇼 (Traditional)
- `USAFlag` - 🇺🇸
- `UKFlag` - 🇬🇧

**Props:**
```typescript
interface FlagIconProps {
  width?: number;       // Width in pixels (default: 20)
  height?: number;      // Height in pixels (default: 14)
  className?: string;   // Additional CSS classes
}
```

**Usage:**
```tsx
import { VietnamFlag, ChinaFlag, TaiwanFlag } from '@/app/components/icons';

// Basic usage
<VietnamFlag />

// Custom size (maintaining aspect ratio)
<VietnamFlag width={30} height={21} />

// With styling
<VietnamFlag className="rounded shadow-sm" />

// All flags
import { FlagIcons } from '@/app/components/icons';
<FlagIcons.Vietnam />
<FlagIcons.China />
```

---

## 🎨 Styling

### Social Icons

Icons use `currentColor` for fill, making them easy to style:

```tsx
// Primary color
<FacebookIcon className="text-blue-600" />

// Hover effects
<TikTokIcon className="text-gray-600 hover:text-black transition-colors" />

// Size with Tailwind
<InstagramIcon className="w-6 h-6 text-pink-600" size={24} />
```

### Flag Icons

Flags have built-in colors but can be styled with CSS:

```tsx
// Shadow
<VietnamFlag className="shadow-md" />

// Border
<ChinaFlag className="border border-gray-300 rounded" />

// Opacity
<TaiwanFlag className="opacity-80 hover:opacity-100" />
```

---

## 🌈 Color References

### Social Media Brand Colors

```css
Facebook:  #1877F2
TikTok:    #000000 (black)
Instagram: #E4405F (gradient: #f09433 → #e6683c → #dc2743 → #cc2366 → #bc1888)
Youtube:   #FF0000
Twitter/X: #000000
LinkedIn:  #0A66C2
```

**Usage in Tailwind:**
```tsx
<FacebookIcon className="text-[#1877F2]" />
<InstagramIcon className="text-[#E4405F]" />
```

---

## 📱 Real-world Examples

### Header Social Links
```tsx
import { FacebookIcon, TikTokIcon } from '@/app/components/icons';

<div className="flex items-center gap-4">
  <a href="#" className="text-gray-600 hover:text-[#1877F2] transition-colors">
    <FacebookIcon size={16} />
  </a>
  <a href="#" className="text-gray-600 hover:text-black transition-colors">
    <TikTokIcon size={16} />
  </a>
</div>
```

### Footer Social Buttons
```tsx
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/app/components/icons';

<div className="flex gap-3">
  <a 
    href="#" 
    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#1877F2] 
               flex items-center justify-center text-gray-600 hover:text-white 
               transition-all hover:-translate-y-1"
  >
    <FacebookIcon size={20} />
  </a>
  {/* More icons... */}
</div>
```

### Language Selector
```tsx
import { VietnamFlag, ChinaFlag, TaiwanFlag } from '@/app/components/icons';

<Menu>
  <Menu.Item>
    <VietnamFlag className="mr-2" />
    <span>Tiếng Việt</span>
  </Menu.Item>
  <Menu.Item>
    <ChinaFlag className="mr-2" />
    <span>中文(简体)</span>
  </Menu.Item>
</Menu>
```

---

## ⚡ Performance

- **Pure SVG**: No external dependencies
- **Tree-shakeable**: Import only what you need
- **Small bundle size**: ~2-5KB total
- **Server-side compatible**: Works with SSR/SSG

---

## 🔧 Customization

### Creating New Icons

1. Get SVG code from source
2. Extract path/shapes
3. Create component:

```tsx
export const CustomIcon: React.FC<SocialIconProps> = ({ 
  size = 24, 
  className = '' 
}) => {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="YOUR_SVG_PATH" />
    </svg>
  );
};
```

---

## 📚 Resources

- **Social Icons**: [simpleicons.org](https://simpleicons.org/)
- **Flag Icons**: [flagicons.lipis.dev](https://flagicons.lipis.dev/)
- **SVG Optimization**: [svgomg.net](https://svgomg.net/)

---

## 🎯 Best Practices

1. **Size**: Use consistent sizes across the same section
2. **Accessibility**: Add `aria-label` to parent links
3. **Hover states**: Always provide visual feedback
4. **Color contrast**: Ensure sufficient contrast ratios
5. **Loading**: Icons are inline, no loading states needed

---

## 🔄 Migration from Tabler Icons

If you're currently using `@tabler/icons-react`:

```tsx
// Before
import { IconBrandFacebook } from '@tabler/icons-react';
<IconBrandFacebook size={20} />

// After
import { FacebookIcon } from '@/app/components/icons';
<FacebookIcon size={20} />
```

**Benefits:**
- Smaller bundle size
- Consistent styling
- Easier customization
- No external dependency

