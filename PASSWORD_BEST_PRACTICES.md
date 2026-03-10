# 🔐 Password Hashing Best Practices Guide

## Lesson Learned: Double-Hashing Bug

A recent bug caused all logins to fail because passwords were being hashed twice:

1. Once manually in the code
2. Again by the Mongoose pre-save hook

**Result**: Users couldn't log in even with correct credentials.

## Golden Rules for Password Handling

### Rule 1: Single Source of Truth

There should be **ONE and ONLY ONE** place where passwords get hashed: the Mongoose pre-save hook.

```javascript
// ✅ CORRECT
userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});
```

### Rule 2: Never Hash Before Model

When creating or updating users, **always pass the plain password**:

```javascript
// ❌ WRONG - causes double hashing
const user = new User({
  email: "user@example.com",
  password: await bcrypt.hash("mypassword", 10), // ← DON'T DO THIS
});
await user.save(); // ← Gets hashed again!

// ✅ CORRECT - let Mongoose handle it
const user = new User({
  email: "user@example.com",
  password: "mypassword", // ← Plain password
});
await user.save(); // ← Mongoose pre-save hook hashes it once
```

### Rule 3: Same for Updates

When updating passwords, use plain text:

```javascript
// ❌ WRONG
user.password = await bcrypt.hash(newPassword, 10);
await user.save();

// ✅ CORRECT
user.password = newPassword; // Plain password
await user.save(); // Pre-save hook hashes it
```

## Common Places This Bug Appears

### 1. Registration Endpoint

```javascript
// ❌ BEFORE FIX
router.post("/register", async (req, res) => {
  const user = new User({
    email: req.body.email,
    password: await bcrypt.hash(req.body.password, 10), // ← BUG!
  });
  await user.save();
});

// ✅ AFTER FIX
router.post("/register", async (req, res) => {
  const user = new User({
    email: req.body.email,
    password: req.body.password, // ← Let pre-save hook hash it
  });
  await user.save();
});
```

### 2. User Seed Scripts

```javascript
// ❌ WRONG
for (const testUser of testUsers) {
  const user = new User({
    email: testUser.email,
    password: await bcrypt.hash(testUser.password, 10), // ← BUG!
  });
  await user.save();
}

// ✅ CORRECT
for (const testUser of testUsers) {
  const user = new User({
    email: testUser.email,
    password: testUser.password, // ← Plain password
  });
  await user.save();
}
```

### 3. Password Reset/Update

```javascript
// ❌ WRONG
async function resetPassword(userId, newPassword) {
  const user = await User.findById(userId);
  user.password = await bcrypt.hash(newPassword, 10); // ← BUG!
  return user.save();
}

// ✅ CORRECT
async function resetPassword(userId, newPassword) {
  const user = await User.findById(userId);
  user.password = newPassword; // ← Plain password
  return user.save();
}
```

## Testing Your Password Implementation

### Verify It's Working

Run this debug script:

```bash
node debug-login.js
```

Should see:

```
✅ Password matches: true
✅ Password now matches: true
```

NOT:

```
❌ PASSWORD MISMATCH - Login will fail!
```

### Manual Test

```bash
# 1. Create test user
node setup-test-users.js

# 2. Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"emailOrPhone": "testuser@example.com", "password": "testpassword"}'

# Should get a token back, not "Invalid credentials"
```

## Code Review Checklist

When reviewing password-related code:

- [ ] No `bcrypt.hash()` calls before `User` model assignment
- [ ] Password stored as plain text in request body → User model
- [ ] Mongoose pre-save hook has password hashing
- [ ] `comparePassword()` is used for validation
- [ ] No double-hashing in seed scripts
- [ ] No double-hashing in password reset functions
- [ ] Test scripts use plain passwords initially

## Architecture Diagram

### ✅ CORRECT FLOW

```
User Password (plain)
       ↓
    User Model (plain password assigned)
       ↓
    Mongoose Pre-save Hook (HASHES HERE)
       ↓
    Database (stores hash)
       ↓
    Login time: bcrypt.compare(plain, hash) ✅ WORKS
```

### ❌ BROKEN FLOW (Before Fix)

```
User Password (plain)
       ↓
    Manual Hash #1 (in code)
       ↓
    User Model (already-hashed password assigned)
       ↓
    Mongoose Pre-save Hook (HASHES AGAIN - Hash #2)
       ↓
    Database (stores hash of hash)
       ↓
    Login time: bcrypt.compare(plain, double-hash) ❌ FAILS
```

## Related Functions

### comparePassword Method (in User model)

```javascript
userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
  // this.password = already-hashed password from DB
  // password = plain password from user
};
```

### Usage in Login

```javascript
const user = await User.findOne({ email });
const isValid = await user.comparePassword(inputPassword);

// ✅ This works only if:
// 1. user.password is a proper bcrypt hash
// 2. inputPassword is the plain password
// 3. No double-hashing occurred
```

## Quick Reference

| Task             | ✅ DO                           | ❌ DON'T                                 |
| ---------------- | ------------------------------- | ---------------------------------------- |
| Register user    | `user.password = plainPassword` | `user.password = await bcrypt.hash(...)` |
| Update password  | `user.password = newPlain`      | `user.password = await bcrypt.hash(...)` |
| Compare password | `user.comparePassword(plain)`   | `await bcrypt.compare(plain, plain)`     |
| Seed users       | `password: plainText`           | `password: await bcrypt.hash(...)`       |
| Debug password   | Pass plain: `"123456"`          | Pass hash: `"$2a$10$..."`                |

## Common Errors & Solutions

### Error: "Invalid credentials" (but password is correct)

- **Cause**: Double hashing bug
- **Fix**: Remove manual bcrypt.hash() before model save

### Error: "Password field is being modified"

- **Cause**: Multiple pre-save hooks modifying password
- **Fix**: Ensure only one pre-save hook exists

### Error: "Failed to compare password"

- **Cause**: comparePassword() receiving wrong input type
- **Fix**: Pass plain text password, not hash

## Recommended Reading

- [bcryptjs Documentation](https://www.npmjs.com/package/bcryptjs)
- [Mongoose Middleware/Hooks](https://mongoosejs.com/docs/middleware.html)
- [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

---

**Last Updated**: March 10, 2026
**For**: Guider Development Team
**Severity**: HIGH - Prevents authentication bypass
