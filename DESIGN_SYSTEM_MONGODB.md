# 🎨 MongoDB-Inspired Design System (Guider v2)

## Global Design System for Professional Developer Platform

A comprehensive, reusable design system inspired by MongoDB, Vercel, and Stripe for the Guider platform.

---

## 🎯 Color Palette

### Primary Colors

- **Accent Green**: `#00ED64` (Primary CTA, highlights)
- **Green Dark**: `#00C853` (Hover states)
- **Green Darker**: `#00A651` (Active states)

### Secondary Palette

- **Teal Secondary**: `#00684A`
- **Teal Dark**: `#023430`

### Backgrounds

- **BG Dark**: `#001E2B` (Primary background)
- **BG Darker**: `#0F172A` (Secondary background)
- **BG Card**: `#111827` (Card & component background)
- **BG Overlay**: `rgba(0, 30, 43, 0.95)`

### Text

- **Text Primary**: `#E5E7EB` (Main text)
- **Text Secondary**: `#9CA3AF` (Secondary text)
- **Text Tertiary**: `#6B7280` (Tertiary text)
- **Text Inverse**: `#001E2B` (On light backgrounds)

### Semantic Colors

- **Success**: `#10B981`
- **Warning**: `#F59E0B`
- **Error**: `#EF4444`
- **Info**: `#3B82F6`

### Borders

- **Border Light**: `#374151`
- **Border Medium**: `#1F2937`
- **Border Dark**: `#111827`

---

## 📝 Typography System

### Font Family

```
Primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
Mono: 'Courier New', monospace
```

### Type Scale

| Name       | Size | Weight | Line Height | Use Case          |
| ---------- | ---- | ------ | ----------- | ----------------- |
| Display XL | 48px | 700    | 1.2         | Page titles       |
| Heading L  | 36px | 700    | 1.25        | Section titles    |
| Heading M  | 24px | 600    | 1.33        | Card titles       |
| Heading S  | 20px | 600    | 1.4         | Component headers |
| Body       | 16px | 400    | 1.5         | Main text         |
| Body Small | 14px | 400    | 1.57        | Secondary text    |
| Body Tiny  | 12px | 400    | 1.67        | Labels, metadata  |
| Code       | 14px | 400    | 1.5         | Code blocks       |

---

## 📐 Spacing & Grid

### Base Unit: 4px (0.25rem)

| Name | Size | Rem  |
| ---- | ---- | ---- |
| xs   | 4px  | 0.25 |
| sm   | 8px  | 0.5  |
| md   | 12px | 0.75 |
| lg   | 16px | 1    |
| xl   | 24px | 1.5  |
| 2xl  | 32px | 2    |
| 3xl  | 48px | 3    |
| 4xl  | 64px | 4    |
| 5xl  | 80px | 5    |
| 6xl  | 96px | 6    |

### Application

- **Component Padding**: lg (16px)
- **Card Padding**: xl (24px)
- **Section Padding**: 3xl (48px) vertical, 4xl (64px) horizontal
- **Gap**: md-lg (12-16px)

---

## 🧩 Component Library

### Buttons

- **Primary**: Green bg (`#00ED64`), dark text, 12px 24px, 8px radius
- **Secondary**: Gray bg (`#1F2937`), light text, 1px border
- **Ghost**: Transparent bg, green text, green border
- **All**: 600 weight, smooth hover (scale 105%), shadow on hover

### Input Fields

- **Height**: 40px
- **Padding**: 10px 16px
- **Border**: 1px solid `#374151`, rounded 6px
- **Background**: `#111827`
- **Focus**: Green border + 3px green shadow
- **Placeholder**: `#6B7280`

### Cards

- **Background**: `#111827`
- **Border**: 1px solid `#1F2937`
- **Border Radius**: 12px
- **Padding**: 24px
- **Shadow**: `0 4px 6px rgba(0, 0, 0, 0.1)` (light)
- **Hover Shadow**: `0 12px 16px rgba(0, 0, 0, 0.15)`

### Badges & Tags

- **Badge**: Padding 6px 12px, radius 6px, font size 12px, 600 weight
- **Tag**: Padding 8px 12px, radius 16px (full), border style
- **Colors**: Success (green), Warning (amber), Error (red), Info (blue), Neutral (gray)

### Data Table

- **Row Height**: 48px
- **Padding**: 16px
- **Hover**: 50% opacity overlay `#1F2937`
- **Header**: Bold weight, `#9CA3AF` text color
- **Borders**: 1px solid `#1F2937`

### Modals & Dialogs

- **Background**: `#111827`
- **Border**: 1px solid `#1F2937`
- **Border Radius**: 12px
- **Padding**: 32px
- **Overlay**: `rgba(0, 30, 43, 0.95)` backdrop blur

---

## 📱 Layouts

### Global Structure

```
┌────────────────────────────────────┐
│        Top Navigation (64px)        │ ← Logo, Search, Nav Links, Profile
├─────────────┬──────────────────────┤
│             │                       │
│  Sidebar    │   Main Content        │ ← Responsive: Collapse on mobile
│  (280px)    │  (Full height)        │
│             │                       │
└─────────────┴──────────────────────┘
```

### Navigation Components

- **Top Bar**: 64px height, solid border bottom, fixed position
- **Sidebar**: 280px width (desktop), 72px (collapsed), animate 300ms
- **Main**: `calc(100vh - 64px)`, padding 32px, responsive

### Dashboard Grid

- **Desktop**: 4 columns, 24px gap
- **Tablet**: 2 columns, 20px gap
- **Mobile**: 1 column, 16px gap

---

## 🎬 Animations

### Transitions

```css
/* Button/Link hover */
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Component scale */
transform: scale(1.05);

/* Fade in */
animation: fadeIn 0.3s ease-in-out;
```

### Loading States

- **Skeleton**: Pulse effect (600ms loop)
- **Spinner**: 360° rotation (1.2s loop)
- **Progress**: Smooth width transition

### Hover Effects

- **Buttons**: Scale 105%, shadow increase
- **Cards**: Scale 102%, shadow increase
- **Links**: Text color → `#00ED64`

---

## 📱 Responsive Breakpoints

| Breakpoint | Range       | Layout                   |
| ---------- | ----------- | ------------------------ |
| Mobile     | 0-640px     | 1 col, hamburger sidebar |
| Tablet     | 641-1024px  | 2 col, collapsed sidebar |
| Desktop    | 1025-1920px | 3-4 col, full sidebar    |
| Ultra      | 1921px+     | Full features            |

### Mobile Adjustments

- Sidebar → Hidden (hamburger menu)
- Padding → 16px
- Gap → 16px
- Font → -10% smaller
- Bottom tab navigation

---

## 🌙 Color Mode

Default: **Dark Mode** (#001E2B background)

Light mode uses inverted palette:

- Dark bg → Light bg (`#FFFFFF`)
- Light text → Dark text (`#001E2B`)
- Green accent → Stays green (`#00ED64`)

---

## 🚀 Implementation Files

1. **tailwind.config.js** - Custom Tailwind theme
2. **globals.css** - CSS variables & global styles
3. **components/** - Reusable React components
4. **layouts/** - Page layout templates
5. **pages/** - Themed pages

---

## ✨ Key Features

✅ Consistent visual language
✅ MongoDB/Vercel/Stripe inspired
✅ Dark mode by default
✅ Fully responsive
✅ Smooth animations
✅ Accessible (WCAG AA)
✅ Developer-focused
✅ Reusable components

---

_Version: 2.0 (MongoDB-Inspired)_
_Updated: March 9, 2026_
