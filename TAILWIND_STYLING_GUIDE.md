# Tailwind CSS Minimal Design System - Implementation Guide

## Color Palette (Minimal & Professional)

### Primary Colors

- **Black**: `#000000` - `text-primary`, `bg-primary`
- **White**: `#FFFFFF` - `text-white`, `bg-white`
- **Gray**: `#6B7280` - `text-secondary`

### Secondary Colors

- **Light Gray**: `#F9FAFB` - `bg-surface`
- **Border Gray**: `#E5E7EB` - `border-border`
- **Hover Gray**: `#F3F4F6` - `bg-surface-hover`

### Accent Colors

- **Blue**: `#0066FF` - `bg-accent`, `text-accent`
- **Light Blue**: `#E0F0FF` - `bg-accent-light`

### Functional Colors

- **Success**: `#059669` - `text-success`, `bg-green-50`
- **Error**: `#DC2626` - `text-error`
- **Warning**: `#D97706` - `text-warning`

## Responsive Breakpoints

- **Mobile (xs)**: 0px - 640px
- **Tablet (md)**: 641px - 1024px
- **Desktop (lg)**: 1025px+

## Component Patterns

### Buttons

```jsx
// Primary Button
<button className="px-4 py-2 bg-primary text-white rounded-button font-semibold hover:bg-black transition-all">
  Button Text
</button>

// Outline Button
<button className="px-4 py-2 border border-border bg-white text-primary rounded-button font-semibold hover:bg-surface-hover transition-all">
  Button Text
</button>

// Ghost Button
<button className="px-4 py-2 text-secondary hover:text-primary hover:bg-surface rounded-button transition-all">
  Button Text
</button>

// Accent Button
<button className="px-4 py-2 bg-accent text-white rounded-button font-semibold hover:bg-blue-600 transition-all">
  Button Text
</button>
```

### Cards

```jsx
// Card with border
<div className="bg-white border border-border rounded-card p-6 shadow-card-light hover:shadow-card-hover transition-all">
  Card Content
</div>

// Card with surface background
<div className="bg-surface border border-border rounded-card p-6 shadow-card-light">
  Card Content
</div>
```

### Forms

```jsx
// Input
<input
  type="text"
  placeholder="Enter text..."
  className="w-full px-md py-2 border border-border rounded-input bg-white text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
/>

// Textarea
<textarea
  placeholder="Enter text..."
  className="w-full px-md py-2 border border-border rounded-input bg-white text-primary resize-none focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
/>

// Select
<select className="w-full px-md py-2 border border-border rounded-input bg-white text-primary focus:outline-none focus:ring-2 focus:ring-accent">
  <option>Option 1</option>
</select>
```

### Typography

```jsx
// Headings
<h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Heading 1</h1>
<h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">Heading 2</h2>
<h3 className="text-xl sm:text-2xl font-semibold text-primary mb-3">Heading 3</h3>

// Body Text
<p className="text-base text-primary leading-relaxed">Body text</p>

// Secondary Text
<p className="text-sm text-secondary">Secondary text</p>
```

### Badges

```jsx
// Primary Badge
<span className="inline-block px-2 py-1 bg-primary text-white rounded-badge text-sm font-medium">Badge</span>

// Secondary Badge
<span className="inline-block px-2 py-1 bg-surface text-secondary rounded-badge text-sm font-medium">Badge</span>

// Success Badge
<span className="inline-block px-2 py-1 bg-green-50 text-success rounded-badge text-sm font-medium">Badge</span>
```

### Responsive Grid Layouts

```jsx
// Auto-responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
  {items.map(item => <div key={item.id}>{item}</div>)}
</div>

// Flex layout (mobile-first)
<div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>
```

### Spacing

```jsx
// Responsive padding
<div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
  Content
</div>

// Responsive gaps
<div className="flex gap-2 sm:gap-4 lg:gap-6">
  Items
</div>

// Responsive margins
<div className="mb-4 sm:mb-6 lg:mb-8">
  Content
</div>
```

### Containers

```jsx
// Max width container
<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
  Content
</div>

// Full width with padding
<div className="w-full px-4 sm:px-6 lg:px-8">
  Content
</div>
```

## Common Patterns

### Header with Navigation

```jsx
<div className="border-b border-border">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
    <h1 className="text-3xl sm:text-4xl font-bold text-primary">Page Title</h1>
    <p className="text-base sm:text-lg text-secondary mt-2">Page subtitle</p>
  </div>
</div>
```

### Tab Navigation

```jsx
<div className="flex gap-1 border-b border-border">
  {tabs.map((tab) => (
    <button
      key={tab.id}
      onClick={() => setActiveTab(tab.id)}
      className={`px-4 py-3 font-semibold text-sm sm:text-base border-b-2 transition-all ${
        activeTab === tab.id
          ? "border-primary text-primary"
          : "border-transparent text-secondary hover:text-primary"
      }`}
    >
      {tab.label}
    </button>
  ))}
</div>
```

### Loading Spinner

```jsx
<div className="inline-block w-4 h-4 border-2 border-border border-t-primary rounded-full animate-spin" />
```

### Empty State

```jsx
<div className="text-center py-12">
  <p className="text-lg text-secondary">No items found</p>
</div>
```

## Mobile-First Responsive Design

Always start with mobile styles and add breakpoints:

```jsx
// Bad (desktop-first)
<div className="lg:w-1/2 md:w-3/4 w-full">

// Good (mobile-first)
<div className="w-full md:w-3/4 lg:w-1/2">
```

## Breakpoint Prefixes

- `sm:` - 640px and up (tablets)
- `md:` - 768px and up (larger tablets)
- `lg:` - 1024px and up (desktops)
- `xl:` - 1280px and up (large desktops)

## Module Implementation Checklist

- [ ] Replace hard-coded colors with Tailwind custom colors
- [ ] Use responsive classes for all layouts (px-responsive, py-responsive, gap-responsive)
- [ ] Add hover states to all interactive elements
- [ ] Test on mobile, tablet, and desktop viewports
- [ ] Ensure sufficient whitespace and padding
- [ ] Use consistent typography scale
- [ ] Hide elements on mobile with hidden sm:block
- [ ] Stack vertically on mobile, horizontally on desktop
- [ ] Min-width for containers instead of fixed widths
- [ ] Test with screen readers and keyboard navigation

## Dark Mode (Future Support)

When implementing dark mode, add classes like:

- `dark:bg-gray-900`
- `dark:text-white`
- `dark:border-gray-700`

## Performance Tips

1. Minimize custom CSS - use Tailwind classes
2. Avoid deeply nested selectors
3. Remove unused colors from tailwind.config.js
4. Use PurgeCSS in production
