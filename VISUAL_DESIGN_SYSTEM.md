# Visual Design System - Color & spacing Reference

## 🎨 Color Palette

### Primary Colors

```
┌─────────────────────────────────────┐
│ PRIMARY BLACK                       │
│ #000000                             │
│ Used for: Main text, primary buttons│
│ Classes: text-primary, bg-primary   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ WHITE                               │
│ #FFFFFF                             │
│ Used for: Backgrounds, content      │
│ Classes: text-white, bg-white       │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ SECONDARY GRAY                      │
│ #6B7280                             │
│ Used for: Supporting text           │
│ Classes: text-secondary             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ LIGHT GRAY (Surface)                │
│ #F9FAFB                             │
│ Used for: Page backgrounds          │
│ Classes: bg-surface                 │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ BORDER GRAY                         │
│ #E5E7EB                             │
│ Used for: Borders, dividers         │
│ Classes: border-border              │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ HOVER GRAY                          │
│ #F3F4F6                             │
│ Used for: Hover states              │
│ Classes: bg-surface-hover           │
└─────────────────────────────────────┘
```

### Accent Colors

```
┌─────────────────────────────────────┐
│ ACCENT BLUE                         │
│ #0066FF                             │
│ Used for: Links, accent buttons     │
│ Classes: text-accent, bg-accent     │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ LIGHT ACCENT BLUE                   │
│ #E0F0FF                             │
│ Used for: Accent backgrounds        │
│ Classes: bg-accent-light            │
└─────────────────────────────────────┘
```

### Functional Colors

```
┌─────────────────────────────────────┐
│ SUCCESS GREEN        #059669        │
│ ERROR RED           #DC2626         │
│ WARNING ORANGE      #D97706         │
│ Used for: Status indicators         │
└─────────────────────────────────────┘
```

## 📏 Spacing Scale

```
xs = 4px    (0.25rem)   Used for: Small gaps, tight spacing
sm = 8px    (0.5rem)    Used for: Inner padding, small gaps
md = 16px   (1rem)      Used for: Standard padding
lg = 24px   (1.5rem)    Used for: Large sections
xl = 32px   (2rem)      Used for: Page sections
2xl = 48px  (3rem)      Used for: Major sections
```

## 📱 Responsive Breakpoints

```
Mobile (xs)
├─ 0px - 640px
├─ Single column layouts
├─ Full-width containers
├─ Stacked components
└─ Larger touch targets

Tablet (sm/md)
├─ 641px - 1024px
├─ 2 column layouts
├─ Adjusted padding
├─ Responsive text sizing
└─ Medium spacing

Desktop (lg/xl)
├─ 1025px - 1920px
├─ 3+ column layouts
├─ Full layout
├─ Optimized whitespace
└─ Large containers
```

## 🔤 Typography Scale

```
Heading 1
├─ Desktop: 40px | 600 weight | medium line-height
├─ Tablet:  32px | 600 weight
├─ Mobile:  32px | 600 weight (if space)
└─ Class: text-3xl sm:text-4xl font-bold

Heading 2
├─ Desktop: 32px | 600 weight
├─ Tablet:  24px | 600 weight
├─ Mobile:  24px | 600 weight
└─ Class: text-2xl sm:text-3xl font-bold

Heading 3
├─ Desktop: 24px | 600 weight
├─ Tablet:  20px | 600 weight
├─ Mobile:  20px | 600 weight
└─ Class: text-xl sm:text-2xl font-semibold

Body
├─ Size: 16px
├─ Weight: 400
├─ Line-height: 1.625
└─ Class: text-base text-primary

Small
├─ Size: 14px
├─ Weight: 400
├─ Used for: Labels, captions
└─ Class: text-sm text-secondary
```

## 🎯 Component Sizing

### Buttons

```
Height: 40px (min - for touch)
Padding: 12px 16px (md)
Border Radius: 8px
Font Weight: 600
Touch-friendly
```

### Cards

```
Padding: 24px (lg)
Border Radius: 12px
Border: 1px solid #E5E7EB
Shadow: 0 1px 3px rgba(0,0,0,0.08) (light)
Shadow Hover: 0 4px 12px rgba(0,0,0,0.12)
Transition: 200ms smooth
```

### Inputs

```
Height: 40px (min)
Padding: 8px 16px (md)
Border Radius: 8px
Border: 1px solid #E5E7EB
Focus: 2px ring offset by 2px
```

## 🎨 Component Examples

### Button States

```
PRIMARY BUTTON                    OUTLINE BUTTON
┌──────────────────┐             ┌──────────────────┐
│    Click me      │  (hover)    │    Click me      │  (hover)
└──────────────────┘             └──────────────────┘
  bg-primary                      border + bg-surface
  text-white                      text-primary
  hover:bg-black                  hover:bg-surface-hover

GHOST BUTTON                      ACCENT BUTTON
┌──────────────────┐             ┌──────────────────┐
│    Click me      │  (hover)    │    Click me      │  (hover)
└──────────────────┘             └──────────────────┘
  text-secondary                  bg-accent
  hover:bg-surface                text-white
```

### Card Elevation

```
RESTING STATE          HOVER STATE
┌──────────────────┐   ┌──────────────────┐
│  Card Content    │   │  Card Content    │  (lifted)
│                  │   │                  │
└──────────────────┘   └──────────────────┘
 shadow-card-light      shadow-card-hover
```

## 🔄 Transitions & Animations

```
Duration: 200ms (default)
Easing: ease (smooth)
Properties: all (all properties animate)

Fade In:   opacity 0 → 1 + slight down movement
Slide In:  opacity 0 → 1 + left movement
Spin:      360° continuous rotation
```

## 💻 Container Layout Pattern

```
┌──────────────────────────────────────────┐
│          PAGE HEADER (border-b)          │
├──────────────────────────────────────────┤
│                                          │
│    max-w-6xl mx-auto                     │
│    px-4 sm:px-6 lg:px-8                  │
│    py-6 sm:py-8                          │
│                                          │
├──────────────────────────────────────────┤
│        PAGE CONTENT                      │
│                                          │
│    max-w-6xl mx-auto                     │
│    px-4 sm:px-6 lg:px-8                  │
│    py-6 sm:py-8                          │
│                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │  Card 1  │ │  Card 2  │ │  Card 3  │ │
│  │ (mobile: │ │ (tablet: │ │ (desk:   │ │
│  │  w-full) │ │  w-1/2)  │ │  w-1/3)  │ │
│  └──────────┘ └──────────┘ └──────────┘ │
│                                          │
└──────────────────────────────────────────┘
```

## 📊 Grid Responsive Pattern

```
MOBILE (xs)              TABLET (sm/md)      DESKTOP (lg)
┌──────────────┐        ┌────────┬────────┐  ┌────┬────┬────┐
│    Card 1    │        │Card 1  │Card 2  │  │ C1 │ C2 │ C3 │
├──────────────┤        ├────────┼────────┤  ├────┼────┼────┤
│    Card 2    │        │Card 3  │Card 4  │  │ C4 │ C5 │ C6 │
├──────────────┤        └────────┴────────┘  └────┴────┴────┘
│    Card 3    │
└──────────────┘

grid-cols-1 md:grid-cols-2 lg:grid-cols-3
gap-4 sm:gap-6
```

## ✅ Design System Checklist

- ✅ Minimal color palette (max 6 colors)
- ✅ Grayscale primary scheme
- ✅ Single accent color (blue)
- ✅ Functional status colors
- ✅ Responsive typography
- ✅ Consistent spacing scale
- ✅ Touch-friendly sizes
- ✅ Accessible contrast ratios
- ✅ Smooth interactions
- ✅ Professional appearance
- ✅ Easy to maintain
- ✅ Fast to implement

## 🚀 Implementation Notes

1. **Colors are centralized** in `tailwind.config.js`
2. **Change colors once**, affects entire app
3. **Use Tailwind classes**, not custom CSS
4. **Mobile-first approach**, use sm:/md:/lg: prefixes
5. **Test on real devices**, not just browser
6. **Consistent patterns**, reuse proven components
7. **Whitespace matters**, don't crowd content
8. **Animations enhance**, don't distract
9. **Accessibility first**, proper contrast and focus states
10. **Performance optimized**, CSS purged in production

---

**Visual Design System v1.0** - Ready for Implementation
