# Component Library Implementation Guide

## Overview

This guide documents the MongoDB-inspired component library for the Guider platform. All components follow the design system specifications and are built with React.

## Global Styles Setup

### CSS Variables

All color, spacing, and animation values are defined as CSS variables in `client/src/styles/globals.css`:

```css
--color-mongo: #00ed64 /* MongoDB Green */ --bg-primary: #001e2b
  /* Dark Background */ --text-primary: #e5e7eb /* Primary Text */
  --space-lg: 16px /* Large spacing */ --transition-base: 200ms
  /* Standard transition */;
```

### Importing in Your App

The globals.css is already imported in `client/src/index.js`:

```javascript
import "./styles/globals.css";
```

## Component Usage

### 1. Button Component

**File:** `client/src/components/ui/Button.js`

**Variants:** primary, secondary, ghost, danger

```jsx
import { Button } from '@/components/ui';

// Primary button
<Button variant="primary" onClick={handleClick}>Click me</Button>

// Secondary button
<Button variant="secondary">Secondary</Button>

// Ghost button
<Button variant="ghost">Ghost</Button>

// With loading state
<Button isLoading={isLoading}>Processing...</Button>

// With icon
<Button icon={<PlusIcon />} iconPosition="left">Add New</Button>

// Full width
<Button fullWidth>Full Width Button</Button>

// Sizes: sm, md (default), lg
<Button size="lg">Large Button</Button>

// Disabled
<Button disabled>Disabled</Button>
```

**Props:**

- `variant`: 'primary' | 'secondary' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `isLoading`: boolean
- `fullWidth`: boolean
- `icon`: React node
- `iconPosition`: 'left' | 'right'

### 2. Card Component

**File:** `client/src/components/ui/Card.js`

```jsx
import { Card } from '@/components/ui';

// Basic card
<Card>
  <Card.Header>
    <h3>Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Content goes here</p>
  </Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>

// Stat card
<Card.Stat
  label="Revenue"
  value="$45,231.89"
  change={{ type: 'up', value: '+12.5%' }}
  icon={<DollarIcon />}
/>

// Hoverable card
<Card hoverable>Hover me</Card>

// Clickable card
<Card clickable onClick={handleCardClick}>Click me</Card>

// Card variants: default, elevated, stat
<Card variant="elevated">Elevated Card</Card>
```

**Props:**

- `variant`: 'default' | 'stat' | 'elevated'
- `hoverable`: boolean
- `clickable`: boolean
- `onClick`: function

**Compound Components:**

- `Card.Header` - Header section
- `Card.Body` - Main content area
- `Card.Footer` - Footer section
- `Card.Stat` - Stat variant (special)

### 3. Input Component

**File:** `client/src/components/ui/Input.js`

```jsx
import { Input } from '@/components/ui';

// Basic input
<Input
  type="email"
  placeholder="Enter email"
  label="Email Address"
  required
/>

// With error
<Input
  label="Password"
  type="password"
  error="Password must be at least 8 characters"
/>

// With helper text
<Input
  label="Username"
  helperText="3-20 characters, alphanumeric only"
/>

// With icon
<Input
  type="email"
  icon={<EnvelopeIcon />}
  iconPosition="left"
  placeholder="Email"
/>

// TextArea
<Input.TextArea
  label="Description"
  placeholder="Enter description"
  rows={5}
  fullWidth
/>

// Size variants: sm, md (default), lg
<Input size="lg" placeholder="Large input" />

// Full width
<Input fullWidth placeholder="Full width" />

// Disabled
<Input disabled placeholder="Disabled" />
```

**Props (Input):**

- `label`: string
- `type`: string (default: 'text')
- `placeholder`: string
- `error`: string
- `helperText`: string
- `icon`: React node
- `iconPosition`: 'left' | 'right'
- `disabled`: boolean
- `required`: boolean
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean

**Props (TextArea):**

- Same as Input + `rows`: number (default: 4)

### 4. Badge Component

**File:** `client/src/components/ui/Badge.js`

```jsx
import { Badge } from '@/components/ui';

// Default badge
<Badge>Default</Badge>

// Variants with colors
<Badge variant="success">Active</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="accent">Accent (MongoDB Green)</Badge>

// With icon
<Badge icon={<CheckIcon />}>Success</Badge>

// Dismissible
<Badge
  dismissible
  onDismiss={() => console.log('dismissed')}
>
  Removable Badge
</Badge>

// Sizes: sm, md (default), lg
<Badge size="lg">Large Badge</Badge>
```

**Props:**

- `variant`: 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent'
- `size`: 'sm' | 'md' | 'lg'
- `icon`: React node
- `dismissible`: boolean
- `onDismiss`: function

### 5. Modal Component

**File:** `client/src/components/ui/Modal.js`

```jsx
import { Modal, Button } from '@/components/ui';
import { useState } from 'react';

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Confirm Action">
        <Modal.Body>
          <p>Are you sure you want to proceed?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirm}>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

// Different sizes: sm, md (default), lg, xl
<Modal size="lg" isOpen={isOpen} onClose={close} title="Large Modal">
  ...
</Modal>

// Without close button
<Modal showCloseButton={false} isOpen={isOpen} onClose={close}>
  ...
</Modal>

// Disable backdrop click
<Modal onBackdropClick={false} isOpen={isOpen} onClose={close}>
  ...
</Modal>
```

**Features:**

- Auto-closes on Escape key
- Body scroll prevented when open
- Click outside (backdrop) to close
- Smooth animations
- WCAG accessible

**Props:**

- `isOpen`: boolean (required)
- `onClose`: function (required)
- `onBackdropClick`: boolean (default: true)
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `title`: string
- `showCloseButton`: boolean (default: true)

**Compound Components:**

- `Modal.Body` - Main content
- `Modal.Footer` - Footer with actions

### 6. Spinner Component

**File:** `client/src/components/ui/Spinner.js`

```jsx
import { Spinner } from '@/components/ui';

// Basic spinner
<Spinner />

// With text
<Spinner text="Loading..." />

// Sizes: sm, md (default), lg, xl
<Spinner size="lg" />

// Color variants: default, accent, success, error
<Spinner variant="accent" />

// In a loading state
{isLoading ? <Spinner size="md" text="Processing..." /> : <Content />}
```

**Props:**

- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `variant`: 'default' | 'accent' | 'success' | 'error'
- `text`: string (optional loading text)

## Color System

### Theme Colors

```css
--color-mongo: #00ed64 /* Primary accent */ --color-mongo-dark: #00c853
  --color-mongo-darker: #00a651 --color-success: #10b981
  --color-warning: #f59e0b --color-error: #ef4444 --color-info: #3b82f6;
```

### Background Colors

```css
--bg-primary: #001e2b /* Main background */ --bg-secondary: #0f172a
  --bg-tertiary: #111827 --bg-card: #111827 --bg-hover: #1f2937;
```

### Text Colors

```css
--text-primary: #e5e7eb /* Primary text */ --text-secondary: #9ca3af
  --text-tertiary: #6b7280 --text-inverse: #001e2b;
```

## Typography

### Font Sizes

```
Display XL:  48px  (headings)
Heading L:   36px
Heading M:   24px
Heading S:   20px
Body:        16px  (default)
Body SM:     14px
Body XS:     12px
```

### Font Family

- Primary: Inter (sans-serif)
- Code: Courier New (monospace)

## Spacing System

All spacing uses a 4px baseline grid:

```
--space-xs:  4px
--space-sm:  8px
--space-md:  12px
--space-lg:  16px
--space-xl:  24px
--space-2xl: 32px
--space-3xl: 48px
--space-4xl: 64px
```

## Responsive Design

### Breakpoints

- Mobile: Up to 640px
- Tablet: 641px to 1024px
- Desktop: 1025px and above

### Media Query Examples

```css
@media (max-width: 640px) {
  /* Mobile styles */
}

@media (max-width: 1024px) {
  /* Tablet styles */
}

@media (min-width: 1025px) {
  /* Desktop styles */
}
```

## Animation & Transitions

### Transition Durations

```css
--transition-fast: 150ms ease-in-out --transition-base: 200ms
  cubic-bezier(0.4, 0, 0.2, 1) --transition-slow: 300ms
  cubic-bezier(0.4, 0, 0.2, 1);
```

### Built-in Animations

- `fadeIn`: Opacity animation (300ms)
- `slideInUp`: Slide + fade animation (300ms)
- `pulse`: Pulse effect (2s loop)
- `spin`: 360° rotation (1s loop)

## Shadow System

```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1) --shadow-md: 0 4px 6px
  rgba(0, 0, 0, 0.1) --shadow-lg: 0 12px 16px rgba(0, 0, 0, 0.15)
  --shadow-accent: 0 0 0 3px rgba(0, 237, 100, 0.1) /* MongoDB green glow */;
```

## Border Radius

```css
--radius-sm: 4px --radius-md: 6px --radius-lg: 12px --radius-xl: 16px;
```

## Import Path Configuration

For cleaner imports, add this to `jsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/components/*": ["components/*"],
      "@/styles/*": ["styles/*"]
    }
  }
}
```

Then use:

```javascript
import { Button, Card } from "@/components/ui";
```

## Best Practices

1. **Always use variant props** - Don't override with inline styles
2. **Use semantic HTML sizes** - sm, md, lg correspond to use cases
3. **Group related components** - Use compound components (Button + Modal.Footer)
4. **Respect spacing grid** - Always use --space-\* variables
5. **Test responsive** - Check mobile, tablet, desktop layouts
6. **Accessibility** - Use `aria-label` on icon buttons, ensure color contrast
7. **Performance** - Memoize components that don't change frequently
8. **Consistency** - Follow the established patterns for new components

## Adding New Components

### Template for New Component

```jsx
import React from "react";
import PropTypes from "prop-types";
import "../../styles/components/NewComponent.css";

const NewComponent = ({
  children,
  variant = "default",
  className = "",
  ...props
}) => {
  const variantClass = `component-${variant}`;
  const componentClass = ["component", variantClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={componentClass} {...props}>
      {children}
    </div>
  );
};

NewComponent.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(["default"]),
  className: PropTypes.string,
};

export default NewComponent;
```

### Export from Index

Add to `client/src/components/ui/index.js`:

```javascript
export { default as NewComponent } from "./NewComponent";
```

## Testing Components

Each component should be tested for:

- ✅ All variants render correctly
- ✅ Props work as expected
- ✅ Responsive behavior (mobile/tablet/desktop)
- ✅ Dark mode appearance (if applicable)
- ✅ Accessibility (keyboard nav, screen readers)
- ✅ Browser compatibility (Chrome, Safari, Firefox)

## Light Mode Support

Components support light mode through CSS custom properties:

```css
html.light {
  --bg-primary: #ffffff;
  --text-primary: #001e2b;
  /* ... other light mode overrides ... */
}
```

Toggle with JavaScript:

```javascript
document.documentElement.classList.toggle("light");
```

## File Structure

```
client/src/
├── components/
│   └── ui/
│       ├── Button.js
│       ├── Card.js
│       ├── Input.js
│       ├── Badge.js
│       ├── Modal.js
│       ├── Spinner.js
│       └── index.js
├── styles/
│   ├── globals.css
│   └── components/
│       ├── Button.css
│       ├── Card.css
│       ├── Input.css
│       ├── Badge.css
│       ├── Modal.css
│       └── Spinner.css
```

## Component Status

| Component | Status | Mobile | Tablet | Desktop | Dark Mode | Accessible |
| --------- | ------ | ------ | ------ | ------- | --------- | ---------- |
| Button    | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |
| Card      | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |
| Input     | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |
| Badge     | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |
| Modal     | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |
| Spinner   | ✅     | ✅     | ✅     | ✅      | ✅        | ✅         |

## Next Steps

1. Create layout components (Header, Sidebar, Footer)
2. Build page templates (Dashboard, Landing)
3. Implement form components (Select, Checkbox, Radio)
4. Add data display components (Table, Pagination)
5. Create overlay components (Tooltip, Popover)
6. Build notification system (Toast, Alert)

---

**Last Updated:** 2024
**Design System:** MongoDB-Inspired Dark UI
**Version:** 1.0.0
