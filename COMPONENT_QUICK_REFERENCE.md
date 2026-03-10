# Component Library Quick Reference

## 🎯 Quick Start

### Install & Import

```javascript
// Import individual components
import { Button, Card, Input, Badge, Modal, Spinner } from "@/components/ui";

// Or import layout components
import { DashboardLayout, TopBar, Sidebar, Container } from "@/components/ui";
```

## 📦 Available Components

### Form & Input Components

| Component          | Status      | Use Case            | Key Props                                |
| ------------------ | ----------- | ------------------- | ---------------------------------------- |
| **Button**         | ✅ Complete | Interactive actions | variant, size, disabled, isLoading, icon |
| **Input**          | ✅ Complete | Text input fields   | type, error, label, icon, required       |
| **Input.TextArea** | ✅ Complete | Multi-line text     | rows, error, label                       |

### Data Display Components

| Component     | Status      | Use Case           | Key Props                        |
| ------------- | ----------- | ------------------ | -------------------------------- |
| **Card**      | ✅ Complete | Content containers | variant, hoverable, clickable    |
| **Card.Stat** | ✅ Complete | Dashboard metrics  | label, value, change, icon       |
| **Badge**     | ✅ Complete | Tags & status      | variant, size, icon, dismissible |

### Overlay Components

| Component   | Status      | Use Case         | Key Props                    |
| ----------- | ----------- | ---------------- | ---------------------------- |
| **Modal**   | ✅ Complete | Dialogs & popups | isOpen, onClose, size, title |
| **Spinner** | ✅ Complete | Loading states   | size, variant, text          |

### Layout Components

| Component           | Status      | Use Case          | Key Props                      |
| ------------------- | ----------- | ----------------- | ------------------------------ |
| **DashboardLayout** | ✅ Complete | Full page layout  | logo, title, sidebar, children |
| **TopBar**          | ✅ Complete | Navigation header | logo, title, rightContent      |
| **Sidebar**         | ✅ Complete | Side navigation   | children, collapsed            |
| **Sidebar.Item**    | ✅ Complete | Nav items         | label, icon, active, badge     |
| **Sidebar.Section** | ✅ Complete | Nav groups        | title, children                |
| **Container**       | ✅ Complete | Content wrapper   | maxWidth, children             |

## 🚀 Common Patterns

### Login Page

```jsx
import { Button, Input, Card } from "@/components/ui";

export default function LoginPage() {
  return (
    <Card>
      <Input label="Email" type="email" required />
      <Input label="Password" type="password" required />
      <Button fullWidth variant="primary">
        Sign In
      </Button>
    </Card>
  );
}
```

### Dashboard with Stats

```jsx
import { DashboardLayout, Card, TopBar } from "@/components/ui";

export default function Dashboard() {
  return (
    <DashboardLayout
      title="Dashboard"
      logo={<span>G</span>}
      sidebar={<NavSidebar />}
    >
      <div className="stats-grid">
        <Card.Stat
          label="Total Users"
          value="1,234"
          change={{ type: "up", value: "+12%" }}
        />
        <Card.Stat
          label="Revenue"
          value="$45,231.89"
          change={{ type: "down", value: "-3%" }}
        />
      </div>
    </DashboardLayout>
  );
}
```

### Confirmation Modal

```jsx
import { Modal, Button } from "@/components/ui";
import { useState } from "react";

export default function ConfirmDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Delete</Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Delete"
      >
        <Modal.Body>Are you sure? This action cannot be undone.</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              /* delete */ setIsOpen(false);
            }}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
```

### Sidebar Navigation

```jsx
import { Sidebar } from "@/components/ui";
import { Home, Users, Settings } from "lucide-react";

export default function NavSidebar() {
  return (
    <Sidebar>
      <Sidebar.Section title="Main">
        <Sidebar.Item icon={<Home />} label="Home" href="/" active />
        <Sidebar.Item icon={<Users />} label="Users" href="/users" />
      </Sidebar.Section>
      <Sidebar.Section title="Admin">
        <Sidebar.Item icon={<Settings />} label="Settings" href="/settings" />
      </Sidebar.Section>
    </Sidebar>
  );
}
```

### Form with Validation

```jsx
import { Button, Input, Card } from "@/components/ui";
import { useState } from "react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email.includes("@")) {
      setError("Invalid email format");
      return;
    }
    // Submit form
  };

  return (
    <Card>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
        required
      />
      <Button onClick={handleSubmit}>Sign Up</Button>
    </Card>
  );
}
```

## 🎨 Color Variant Guide

### Button Variants

```jsx
<Button variant="primary">Primary (Green)</Button>
<Button variant="secondary">Secondary (Gray)</Button>
<Button variant="ghost">Ghost (Transparent)</Button>
<Button variant="danger">Danger (Red)</Button>
```

### Badge Variants

```jsx
<Badge variant="default">Default</Badge>
<Badge variant="success">Success (Green)</Badge>
<Badge variant="warning">Warning (Orange)</Badge>
<Badge variant="error">Error (Red)</Badge>
<Badge variant="info">Info (Blue)</Badge>
<Badge variant="accent">Accent (MongoDB Green)</Badge>
```

### Spinner Variants

```jsx
<Spinner variant="default" />
<Spinner variant="accent" />
<Spinner variant="success" />
<Spinner variant="error" />
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (hamburger menu, single column)
- **Tablet**: 640px - 1024px (2 columns, collapsed sidebar)
- **Desktop**: > 1024px (full layout, expanded sidebar)

## ♿ Accessibility Features

All components include:

- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ ARIA labels and roles
- ✅ Focus indicators
- ✅ Semantic HTML
- ✅ Screen reader friendly
- ✅ Color contrast (WCAG AA)

## 🌙 Dark Mode

Dark mode is default. Light mode available via:

```javascript
document.documentElement.classList.toggle("light");
```

All components automatically adjust in light mode.

## 📏 Sizing & Spacing

### Button Sizes

- `sm`: Compact (32px height)
- `md`: Default (40px height)
- `lg`: Large (48px height)

### Input Sizes

- `sm`: Compact (32px height)
- `md`: Default (40px height)
- `lg`: Large (48px height)

### Modal Sizes

- `sm`: 360px max-width
- `md`: 480px max-width (default)
- `lg`: 640px max-width
- `xl`: 800px max-width

### Spacing Scale (4px grid)

```
xs: 4px    sm: 8px    md: 12px   lg: 16px
xl: 24px   2xl: 32px  3xl: 48px  4xl: 64px
```

## 🔧 Common Props

### Most Components Support

```typescript
className?: string        // Additional CSS classes
...props                  // Standard HTML attributes
```

### Interactive Components Support

```typescript
disabled?: boolean        // Disable interaction
onClick?: function       // Click handler
```

### Themed Components Support

```typescript
variant?: string         // Style variant
size?: 'sm' | 'md' | 'lg'  // Component size
```

## 🎯 Design Tokens

### Colors

```javascript
// MongoDB Green (Accent)
'--color-mongo': '#00ED64'

// Semantic
'--color-success': '#10B981'
'--color-warning': '#F59E0B'
'--color-error': '#EF4444'
'--color-info': '#3B82F6'

// Backgrounds
'--bg-primary': '#001E2B'
'--bg-secondary': '#0F172A'
'--bg-card': '#111827'
```

### Transitions

```javascript
'--transition-fast': '150ms ease-in-out'
'--transition-base': '200ms cubic-bezier(0.4, 0, 0.2, 1)'
'--transition-slow': '300ms cubic-bezier(0.4, 0, 0.2, 1)'
```

## 📝 Component Examples Path

Each component file has docstring examples at the top:

```javascript
/**
 * @example
 * // Basic usage
 * <Button>Click me</Button>
 *
 * // With props
 * <Button variant="primary" size="lg">Large Button</Button>
 */
```

## 🚦 Implementation Status

### Phase 1: Core Components ✅

- ✅ Button (all variants & sizes)
- ✅ Card (default, stat, elevated)
- ✅ Input (text, email, password, textarea)
- ✅ Badge (all colors & sizes)
- ✅ Modal (all sizes with animations)
- ✅ Spinner (all variants)

### Phase 2: Layout Components ✅

- ✅ TopBar (sticky navigation)
- ✅ Sidebar (collapsible navigation)
- ✅ Container (responsive wrapper)
- ✅ DashboardLayout (complete layout)

### Phase 3: Advanced Components 🚧 (Next)

- ⏳ Select/Dropdown
- ⏳ Checkbox & Radio
- ⏳ Table with sorting/filtering
- ⏳ Pagination
- ⏳ Tabs
- ⏳ Tooltip & Popover
- ⏳ Toast/Alert notifications
- ⏳ Avatar and user profiles

### Phase 4: Forms & Validation 🚧 (Next)

- ⏳ Form wrapper component
- ⏳ Form validation library
- ⏳ Date picker
- ⏳ Time picker
- ⏳ File upload

## 🔗 File Locations

```
client/src/
├── components/ui/
│   ├── Button.js
│   ├── Card.js
│   ├── Input.js
│   ├── Badge.js
│   ├── Modal.js
│   ├── Spinner.js
│   ├── Layout.js
│   └── index.js
└── styles/components/
    ├── Button.css
    ├── Card.css
    ├── Input.css
    ├── Badge.css
    ├── Modal.css
    ├── Spinner.css
    └── Layout.css
```

## 💡 Pro Tips

1. **Use compound components** - `Card.Header`, `Modal.Footer`, etc.
2. **Leverage CSS variables** - Use `--color-mongo`, `--space-lg`, etc.
3. **Responsive by default** - All components work mobile-first
4. **Keyboard accessible** - Tab through all interactive elements
5. **ForwardRef enabled** - Can use `ref` on all components
6. **PropTypes included** - Full type checking in development

## 🐛 Debugging

Enable debug logging in components:

```javascript
// Add to component props
data-debug="true"
```

Check accessibility:

```javascript
// Use browser accessibility inspector
// Firefox: Accessibility Inspector (Shift+F12 → Accessibility tab)
// Chrome: DevTools → Accessibility tab
```

## 📚 Further Reading

- [COMPONENT_LIBRARY_GUIDE.md](./COMPONENT_LIBRARY_GUIDE.md) - Detailed component documentation
- [DESIGN_SYSTEM_MONGODB.md](./DESIGN_SYSTEM_MONGODB.md) - Design system specification
- [globals.css](./client/src/styles/globals.css) - CSS variables and utilities

---

**Version:** 1.0.0
**Updated:** 2024
**Status:** Production Ready ✅
