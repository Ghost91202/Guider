# 🚀 Component Library - Getting Started Guide

**Status:** ✅ Production Ready
**Made For:** Guider Platform (MongoDB-Inspired Design)
**Last Updated:** 2024

---

## 📋 What You've Got

A complete, production-ready component library with:

- ✅ 12 React components
- ✅ 50+ CSS design tokens
- ✅ Dark mode by default
- ✅ Fully responsive (mobile → desktop)
- ✅ Full accessibility support
- ✅ Zero external CSS framework dependencies

---

## ⚡ 5-Minute Quick Start

### 1. Import Components

```javascript
// In your page/component file
import { Button, Card, Input } from "@/components/ui";
```

### 2. Use in JSX

```jsx
<Button variant="primary">Click Me</Button>

<Card>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content</Card.Body>
</Card>

<Input label="Email" type="email" />
```

### 3. That's It!

Components automatically use MongoDB-inspired colors, spacing, and fonts. Done! 🎉

---

## 🎨 Component Overview (Cheat Sheet)

### Button

```jsx
// Variants: primary (green), secondary (gray), ghost (outline), danger (red)
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>

// Sizes: sm, md (default), lg
<Button size="lg">Large</Button>

// States
<Button disabled>Disabled</Button>
<Button isLoading>Loading...</Button>
<Button fullWidth>Full Width</Button>

// With icon
<Button icon={<PlusIcon />}>Add Item</Button>
```

### Card

```jsx
// Basic card
<Card>
  <Card.Header>Header</Card.Header>
  <Card.Body>Content</Card.Body>
  <Card.Footer>Footer</Card.Footer>
</Card>

// Stat card (for dashboards)
<Card.Stat
  label="Revenue"
  value="$45,231.89"
  change={{ type: 'up', value: '+12.5%' }}
  icon={<DollarIcon />}
/>

// Variants & interact
<Card variant="elevated" hoverable clickable onClick={handleClick}>
  Click me!
</Card>
```

### Input

```jsx
// Basic input
<Input type="email" placeholder="Email" />

// With label and error
<Input
  label="Password"
  type="password"
  error="Password too short"
  required
/>

// With helper text
<Input
  label="Username"
  helperText="3-20 characters"
/>

// With icon
<Input
  icon={<EnvelopeIcon />}
  placeholder="Email"
  iconPosition="left"
/>

// TextArea
<Input.TextArea
  label="Description"
  rows={5}
  fullWidth
/>
```

### Badge

```jsx
// Variants: default, success (green), warning (orange), error (red), info (blue), accent (mongo green)
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>

// With icon
<Badge icon={<CheckIcon />}>Verified</Badge>

// Dismissible
<Badge dismissible onDismiss={() => console.log('removed')}>
  Removable
</Badge>

// Sizes: sm, md (default), lg
<Badge size="lg">Large Badge</Badge>
```

### Modal

```jsx
import { useState } from "react";

export default function MyModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
      >
        <Modal.Body>
          <p>Are you sure?</p>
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
}
```

### Spinner

```jsx
// Basic spinner
<Spinner />

// With text
<Spinner text="Loading..." />

// Sizes: sm, md (default), lg, xl
<Spinner size="lg" />

// Variants: default, accent (mongo green), success (green), error (red)
<Spinner variant="accent" />
```

---

## 🏗 Layout Components

### DashboardLayout (Complete Page)

```jsx
import { DashboardLayout, Card } from "@/components/ui";

export default function Dashboard() {
  return (
    <DashboardLayout
      title="My Dashboard"
      logo={<span>G</span>}
      sidebar={<NavigationMenu />}
    >
      {/* Your page content here */}
      <Card>Welcome to Dashboard</Card>
    </DashboardLayout>
  );
}
```

### TopBar

```jsx
import { TopBar, Button } from "@/components/ui";

<TopBar
  logo={<span>G</span>}
  title="Dashboard"
  rightContent={
    <Button variant="ghost" size="sm">
      Sign Out
    </Button>
  }
/>;
```

### Sidebar Navigation

```jsx
import { Sidebar } from "@/components/ui";
import { Home, Users, Settings } from "lucide-react";

<Sidebar>
  <Sidebar.Section title="Main">
    <Sidebar.Item icon={<Home />} label="Home" href="/" active />
    <Sidebar.Item icon={<Users />} label="Users" href="/users" badge="3" />
  </Sidebar.Section>

  <Sidebar.Section title="Admin">
    <Sidebar.Item icon={<Settings />} label="Settings" href="/settings" />
  </Sidebar.Section>
</Sidebar>;
```

### Container (Responsive Wrapper)

```jsx
import { Container, Card } from "@/components/ui";

<Container maxWidth="lg">
  <Card>Centered content with max-width</Card>
</Container>;
```

---

## 🎯 Real-World Examples

### Login Page

```jsx
import { Card, Input, Button } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md">
        <Card.Header>
          <h2>Sign In</h2>
        </Card.Header>
        <Card.Body className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Card.Body>
        <Card.Footer>
          <Button fullWidth variant="primary">
            Sign In
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
```

### Dashboard with Stats

```jsx
import { DashboardLayout, Card } from "@/components/ui";

export default function Dashboard() {
  return (
    <DashboardLayout title="Dashboard" sidebar={<NavSidebar />}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card.Stat
          label="Total Users"
          value="1,234"
          change={{ type: "up", value: "+12%" }}
        />
        <Card.Stat
          label="Active Sessions"
          value="456"
          change={{ type: "down", value: "-3%" }}
        />
        <Card.Stat
          label="Revenue"
          value="$45,231"
          change={{ type: "up", value: "+23%" }}
        />
        <Card.Stat
          label="Conversion"
          value="3.24%"
          change={{ type: "up", value: "+0.5%" }}
        />
      </div>
    </DashboardLayout>
  );
}
```

### Delete Confirmation

```jsx
import { Modal, Button, Badge } from "@/components/ui";
import { useState } from "react";

export default function DeleteItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="ghost" onClick={() => setIsOpen(true)}>
        Delete
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Deletion"
        size="sm"
      >
        <Modal.Body>
          <p className="mb-4">
            Are you sure you want to delete{" "}
            <Badge variant="error">{item.name}</Badge>?
          </p>
          <p className="text-sm text-gray-500">This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              handleDelete(item.id);
              setIsOpen(false);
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

---

## 💡 Common Patterns

### Button Loading State

```jsx
const [isLoading, setIsLoading] = useState(false);

const handleSubmit = async () => {
  setIsLoading(true);
  await submitForm();
  setIsLoading(false);
};

<Button isLoading={isLoading} onClick={handleSubmit}>
  Submit
</Button>;
```

### Input with Error

```jsx
const [email, setEmail] = useState("");
const [error, setError] = useState("");

const handleChange = (e) => {
  const value = e.target.value;
  setEmail(value);
  setError(!value.includes("@") ? "Invalid email" : "");
};

<Input type="email" value={email} onChange={handleChange} error={error} />;
```

### Conditional Rendering with Spinner

```jsx
{
  isLoading ? <Spinner text="Loading..." /> : <Card>Content</Card>;
}
```

### Modal with Form

```jsx
<Modal isOpen={isOpen} onClose={close} title="Add Item">
  <Modal.Body>
    <Input label="Name" placeholder="Item name" />
    <Input label="Description" />
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={close}>
      Cancel
    </Button>
    <Button variant="primary" onClick={handleAdd}>
      Add
    </Button>
  </Modal.Footer>
</Modal>
```

---

## 🎨 Customization

### Change MongoDB Green Accent

Edit `client/src/styles/globals.css`:

```css
:root {
  --color-mongo: #ff6b6b; /* Change to any color */
  --color-mongo-dark: #ff5252;
  --color-mongo-darker: #ff4444;
}
```

### Adjust Spacing

```css
/* In globals.css - change the base multiplier */
--space-lg: 20px; /* Was 16px, now 20px for all spacing */
```

### Add New Button Variant

```css
/* In client/src/styles/components/Button.css */
.btn-custom {
  background-color: #ff6b6b;
  color: white;
}
```

Then use:

```jsx
<Button variant="custom">Custom Button</Button>
```

---

## 📱 Responsive Design

All components are **responsive by default**:

```jsx
// Mobile (< 640px)
// - Single column layout
// - Smaller text and padding
// - Touch-friendly buttons

// Tablet (640px - 1024px)
// - Two columns
// - Medium spacing

// Desktop (> 1024px)
// - Full layout
// - Larger spacing
// - Side-by-side components
```

Test with browser DevTools:

1. Press `F12` (DevTools)
2. Click device toggle (Ctrl+Shift+M)
3. Select device size to test

---

## 🌙 Dark & Light Mode

### Default: Dark Mode ✅

- Background: #001E2B (dark navy)
- Text: #E5E7EB (light gray)
- Accent: #00ED64 (MongoDB green)

### Toggle Light Mode

```javascript
// Toggle button in your app
const toggleMode = () => {
  document.documentElement.classList.toggle("light");
};
```

All components automatically adapt when mode changes. No code changes needed!

---

## 📚 Documentation Files

Keep these handy:

1. **COMPONENT_QUICK_REFERENCE.md** - Quick lookup (5 min read)
2. **COMPONENT_LIBRARY_GUIDE.md** - Full reference (15 min read)
3. **DESIGN_SYSTEM_MONGODB.md** - Design tokens (10 min read)
4. **globals.css** - CSS variables source

---

## 🐛 Troubleshooting

### Components not showing?

```javascript
// Make sure you're importing from the right place:
✅ import { Button } from '@/components/ui';
❌ import Button from '@/components/ui';
```

### Styles not applying?

```javascript
// Check that globals.css is imported in index.js:
✅ In client/src/index.js:
   import './styles/globals.css';
```

### Colors not showing?

```javascript
// Check CSS variables are defined:
✅ In client/src/styles/globals.css:
   :root { --color-mongo: #00ED64; }
```

### Mobile not responsive?

```javascript
// Add viewport meta tag (usually already in index.html):
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

---

## ✨ What's Next?

### 1. Test Components (5 min)

```bash
cd client
npm start
# Visit http://localhost:3000
```

### 2. Update Your Pages

- Login/Register → use Button + Input
- Dashboard → use DashboardLayout + Cards
- Forms → use Input with validation
- Dialogs → use Modal

### 3. Build Missing Components (Later)

- Select/Dropdown
- Table
- Pagination
- Checkbox/Radio
- And more...

---

## 🚀 Pro Tips

1. **Use compound components** - `Card.Header`, `Modal.Footer`
2. **PropTypes provide hints** - Your IDE will autocomplete props
3. **CSS variables are your friend** - Use `var(--color-mongo)` in custom CSS
4. **Dark mode is free** - All components support it automatically
5. **Keyboard navigation works** - Tab through interactive elements
6. **Mobile-first designed** - Phones work great automatically
7. **No dependencies to manage** - Just React, no extra NPM packages
8. **Customizable with props** - Almost everything is configurable

---

## 📞 Quick Reference

### Import Everything You Need

```javascript
// Form components
import { Button, Input, Badge } from "@/components/ui";

// Display components
import { Card, Spinner, Modal } from "@/components/ui";

// Layout components
import { DashboardLayout, TopBar, Sidebar, Container } from "@/components/ui";
```

### Common Patterns

- **Button States:** `variant`, `size`, `disabled`, `isLoading`
- **Cards:** Use `.Header`, `.Body`, `.Footer` for structure
- **Input:** Add `error` prop for validation, `icon` for prefixes
- **Modal:** Set `isOpen` boolean and `onClose` callback
- **Layouts:** Wrap pages with `DashboardLayout` or `Container`

### CSS Variables You'll Use Most

```css
--color-mongo: #00ed64 /* Accent color */ --space-lg: 16px /* Main spacing */
  --text-primary: #e5e7eb /* Text color */ --transition-base: 200ms
  /* Standard duration */;
```

---

## ✅ You're Ready!

Everything is set up and ready to use. Start building with confidence:

```jsx
import { DashboardLayout, Card, Button } from "@/components/ui";

export default function App() {
  return (
    <DashboardLayout title="Welcome">
      <Card>
        <Button variant="primary">Build Something Great!</Button>
      </Card>
    </DashboardLayout>
  );
}
```

**Happy coding! 🚀**

---

**Version:** 1.0.0
**Status:** ✅ Production Ready
**Last Updated:** 2024
