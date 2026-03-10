# Guider Design System - Premium Minimal UI

## Overview

Guider uses a **minimal, premium design system** inspired by Silicon Valley tech companies. The system focuses on clean interfaces, excellent typography, and subtle animations, all while maintaining a professional and modern aesthetic.

### Design Philosophy

- **Minimal**: Only use 2-3 colors maximum per theme
- **Premium**: Subtle shadows, generous whitespace, and thoughtful interactions
- **Focused**: Distraction-free design that prioritizes content
- **Accessible**: WCAG-compliant with proper contrast ratios
- **Responsive**: Works perfectly on all device sizes

---

## Color Palette

### Light Theme

```
Background:      #FFFFFF
Surface:         #FAFAFA
Border:          #E5E5E5
Primary Text:    #000000
Secondary Text:  #737373
Tertiary Text:   #D4D4D4
Accent:          #0066FF (Blue)
Success:         #16A34A (Green)
Error:           #DC2626 (Red)
Warning:         #EA580C (Orange)
```

### Dark Theme

```
Background:      #0F0F0F
Surface:         #1A1A1A
Border:          #2A2A2A
Primary Text:    #FFFFFF
Secondary Text:  #A3A3A3
Tertiary Text:   #515151
Accent:          #3B82F6 (Lighter Blue)
Success:         #22C55E (Lighter Green)
Error:           #EF4444 (Lighter Red)
Warning:         #F97316 (Lighter Orange)
```

---

## Typography

### Font Family

- **Headings**: Inter, Geist, Satoshi
- **Body**: Inter

### Font Sizes & Weights

```
h1          32px, Bold (700)
h2          24px, Bold (700)
h3          20px, Semibold (600)
h4          16px, Semibold (600)
Body        16px, Regular (400)
Small       14px, Regular (400)
```

---

## Spacing System

```
xs:   4px   (2px line height)
sm:   8px   (minimal padding)
md:   16px  (standard padding)
lg:   24px  (large padding/gaps)
xl:   32px  (section spacing)
xxl:  48px  (major section spacing)
```

---

## Border Radius

```
sm:   4px    (tight radius)
md:   8px    (input radius)
lg:   12px   (card radius)
xl:   16px   (large elements)
full: 9999px (pill-shaped)
```

---

## Shadows

```
sm:  0 1px 2px rgba(0, 0, 0, 0.05)
md:  0 2px 8px rgba(0, 0, 0, 0.08)
lg:  0 4px 16px rgba(0, 0, 0, 0.1)
```

---

## Components

### Button

```jsx
<button className="btn btn-primary">Primary Button</button>
<button className="btn btn-secondary">Secondary Button</button>
<button className="btn btn-outline">Outline Button</button>
```

**Variants**: `primary`, `secondary`, `outline`
**States**: Default, Hover, Focus, Active

### Card

```jsx
<div className="card">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>
```

**Features**: Subtle border, soft shadow on hover, smooth transitions

### Input

```jsx
<input type="text" className="input" placeholder="Enter text..." />
```

**Features**: Smooth focus state, custom styling, accessible

### Badge

```jsx
<span className="badge">Default</span>
<span className="badge badge-accent">Accent</span>
<span className="badge badge-success">Success</span>
```

---

## Dark/Light Theme Toggle

### How It Works

1. **ThemeProvider** in `context/ThemeContext.js` manages theme state
2. Theme preference is saved to `localStorage`
3. CSS custom properties update automatically via `[data-theme]` attribute
4. **ThemeToggle** component in navbar allows switching

### Usage

```jsx
import { useTheme } from "./context/ThemeContext";

function MyComponent() {
  const { isDark, setIsDark, currentTheme } = useTheme();

  return <button onClick={() => setIsDark(!isDark)}>Toggle Theme</button>;
}
```

---

## CSS Variables

All color and spacing values use CSS custom properties for easy theme switching:

```css
/* Light Theme (Default) */
:root {
  --color-bg: #ffffff;
  --color-text-primary: #000000;
  --color-accent: #0066ff;
  --spacing-md: 16px;
  --radius-lg: 12px;
  /* ... etc */
}

/* Dark Theme */
[data-theme="dark"] {
  --color-bg: #0f0f0f;
  --color-text-primary: #ffffff;
  --color-accent: #3b82f6;
  /* ... etc */
}
```

---

## Page Structure

### Navbar

- Global navigation bar on all pages
- Theme toggle button
- User authentication links

### Footer

- Organized into 4 sections: Brand, Product, Resources, Company
- Social media links
- Copyright information

### Main Content

- Responsive container (max-width: 1200px)
- Generous padding and spacing
- Cards for organizing content

---

## Best Practices

### 1. Use CSS Variables

```css
/* ✅ Good */
background-color: var(--color-surface);
padding: var(--spacing-lg);

/* ❌ Avoid */
background-color: #fafafa;
padding: 24px;
```

### 2. Consistent Spacing

```css
/* ✅ Use spacing scale */
margin: var(--spacing-lg);
gap: var(--spacing-md);

/* ❌ Random values */
margin: 23px;
gap: 15px;
```

### 3. Hover States

```css
/* ✅ Smooth transitions */
.card {
  transition: all var(--transition-normal);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
```

### 4. Responsive Design

```css
/* ✅ Mobile-first */
.grid {
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

---

## Transitions & Animations

```css
--transition-fast: 150ms ease-out --transition-normal: 250ms ease-out
  --transition-slow: 400ms ease-out;
```

Use for hover effects, theme changes, and interactive elements.

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for text
- Focus states always visible
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support

---

## File Structure

```
client/src/
├── context/
│   └── ThemeContext.js        # Theme management
├── components/
│   ├── Navbar.js              # Global navbar
│   ├── Navbar.css
│   ├── Footer.js              # Global footer
│   ├── Footer.css
│   ├── ThemeToggle.js          # Theme toggle button
│   └── ThemeToggle.css
├── pages/
│   ├── LandingPage.js          # Modern landing page
│   ├── LandingPage.css
│   ├── InterviewPrepGuide.js   # Public learning page
│   ├── CodingPracticeGuide.js  # Public learning page
│   ├── CareerRoadmapsGuide.js  # Public learning page
│   └── PublicPages.css         # Shared public page styles
├── styles/
│   └── global.css              # Global theme styles
├── design-system.js            # Design tokens
└── index.css                   # Root styles
```

---

## Integration Points

### ThemeProvider

Wrap your App with ThemeProvider to enable theme switching:

```jsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

### Global Styles

Import `styles/global.css` in your main index.css to apply the design system globally.

### useTheme Hook

Access theme state in any component:

```jsx
const { isDark, setIsDark, currentTheme } = useTheme();
```

---

## Future Enhancements

- [ ] Animated 3D illustrations using Three.js or Spline
- [ ] Micro-animations for better UX
- [ ] Additional color themes (System preference detection)
- [ ] Component storybook documentation
- [ ] Accessibility audit and improvements
- [ ] Animation guides and best practices

---

## Support

For questions about the design system or to report issues:

1. Check this documentation first
2. Review existing components
3. Test across light and dark themes
4. Consider mobile responsiveness
