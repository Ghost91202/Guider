# OAuth & Admin Authentication Setup

## 🔐 Admin Account Setup

### Overview

- **Single Admin User**: Only ONE admin credential exists for the entire platform
- **No Registration**: Admins cannot be registered through the UI or API
- **Seeded User**: Admin account is created via a seed script
- **Secure Credentials**: Stored securely in MongoDB with bcrypt hashing

### Quick Start

#### 1. Run the Admin Seed Script

```bash
cd /Users/xom/Documents/Projects/Guider/server
node scripts/seedAdminUser.js
```

**Output:**

```
📊 Connecting to MongoDB: mongodb://127.0.0.1:27017/guider
✅ Connected to MongoDB

🚀 Creating new admin user...

✅ Admin user created successfully!

═══════════════════════════════════════════════════════════
🔐 ADMIN CREDENTIALS (Save this securely!)
═══════════════════════════════════════════════════════════
📧 Email:    admin@guider.com
📱 Phone:    9876543210
🔑 Password: AdminGuider@2026
👤 Role:     super_admin
═══════════════════════════════════════════════════════════

⚠️  IMPORTANT SECURITY REMINDERS:
   1. Change the default password after first login
   2. Enable 2FA for admin account
   3. Store these credentials securely
   4. Do NOT share these credentials
   5. Only one admin user exists - cannot register new admins via UI
```

#### 2. Login to Admin Panel

1. Start the backend: `npm run dev` in `/server`
2. Start the frontend: `npm start` in `/client`
3. Navigate to `http://localhost:3000/admin/login`
4. Enter credentials:
   - Email: `admin@guider.com`
   - Password: `AdminGuider@2026`

#### 3. Security Steps After First Login

1. **Change Password**
   - Go to Admin Settings
   - Change password to something unique and secure

2. **Enable 2FA**
   - Enable two-factor authentication
   - Use authenticator app or SMS

3. **Store Credentials**
   - Keep credentials in a password manager (1Password, LastPass, etc.)
   - Never commit to version control

### Reset Admin Password

If you need to reset the admin password:

```bash
cd /Users/xom/Documents/Projects/Guider/server
node scripts/seedAdminUser.js --reset
```

This will reset the password to the default (`AdminGuider@2026`).

---

## 🔓 OAuth for Regular Users

### Overview

- **Multiple Providers**: Google, GitHub, LinkedIn
- **Automatic Account Creation**: Creates account on first OAuth login
- **Email Linking**: Links OAuth to existing email if account exists
- **No Phone Required**: OAuth users can skip phone number initially

### Supported OAuth Providers

#### 1. Google OAuth

- **Endpoint**: `POST /api/auth/oauth/google`
- **Required Fields**:
  ```json
  {
    "googleId": "string (unique Google ID)",
    "email": "string",
    "name": "string",
    "photoUrl": "string (optional)"
  }
  ```
- **Response**: JWT token + user object

#### 2. GitHub OAuth

- **Endpoint**: `POST /api/auth/oauth/github`
- **Required Fields**:
  ```json
  {
    "githubId": "string (unique GitHub ID)",
    "email": "string",
    "name": "string",
    "photoUrl": "string (optional)"
  }
  ```
- **Response**: JWT token + user object

#### 3. LinkedIn OAuth

- **Endpoint**: `POST /api/auth/oauth/linkedin`
- **Required Fields**:
  ```json
  {
    "linkedinId": "string (unique LinkedIn ID)",
    "email": "string",
    "name": "string",
    "photoUrl": "string (optional)"
  }
  ```
- **Response**: JWT token + user object

### Frontend Integration

#### Login Page (`/login`)

```jsx
// OAuth buttons are available on the login page
// Users can click: Google, GitHub, or LinkedIn
// Or use traditional email/phone + password

// Example:
// [Google Login] [GitHub Login] [LinkedIn Login]
```

#### Register Page (`/register`)

```jsx
// OAuth signup available alongside traditional form
// Users can sign up with OAuth or email/phone
// Both methods create jobseeker accounts
```

### Backend Implementation Details

#### User Model Updates

```javascript
// OAuth fields added to User schema:
oauthProvider: { type: String, enum: ['local', 'google', 'github', 'linkedin'], default: 'local' },
googleId: { type: String, sparse: true, unique: true },
githubId: { type: String, sparse: true, unique: true },
linkedinId: { type: String, sparse: true, unique: true },
oauthEmail: { type: String, sparse: true },
oauthPhotoUrl: String,
```

#### OAuth Flow

1. **First-Time OAuth Login**:
   - User clicks OAuth provider button
   - Frontend sends OAuth data to backend
   - Backend checks if OAuth ID exists
   - If not, checks if email exists
   - Creates new account if email is new
   - Returns JWT token + user object
   - Frontend stores token and redirects to dashboard

2. **Returning User**:
   - OAuth ID found in database
   - Returns existing user account
   - Grants JWT token
   - Redirects to dashboard

3. **Email Collision**:
   - OAuth email matches existing user email
   - Links OAuth ID to existing account
   - Returns user token
   - Allows seamless account linking

### Testing OAuth (Development)

Currently, OAuth uses mock data for testing. To implement real OAuth:

#### Google OAuth

1. Create OAuth credentials at [Google Cloud Console](https://console.cloud.google.com)
2. Install Google SDK:
   ```bash
   npm install @react-oauth/google
   ```
3. Implement Google Sign-In in frontend
4. Replace mock data with real Google ID and email

#### GitHub OAuth

1. Register app at [GitHub Developer Settings](https://github.com/settings/developers)
2. Install GitHub SDK:
   ```bash
   npm install @octokit/auth-oauth-device
   ```
3. Implement GitHub login in frontend
4. Replace mock data with real GitHub ID

#### LinkedIn OAuth

1. Create app at [LinkedIn Developer Portal](https://www.linkedin.com/developers)
2. Install LinkedIn SDK:
   ```bash
   npm install @react-oauth/linkedin
   ```
3. Implement LinkedIn login in frontend
4. Replace mock data with real LinkedIn ID

### Environment Variables

Add to `.env`:

```env
# OAuth Secrets (for production)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Admin
ADMIN_EMAIL=admin@guider.com
ADMIN_PHONE=9876543210
ADMIN_PASSWORD=AdminGuider@2026
```

---

## 🔒 Security Best Practices

### Admin Account Security

1. ✅ Single admin user prevents unauthorized account creation
2. ✅ Password hashed with bcrypt (10 salt rounds)
3. ✅ JWT tokens expire in 7 days
4. ✅ Access logs tracked for every admin action
5. ✅ 2FA support available

### OAuth Security

1. ✅ Provider IDs must be unique per provider
2. ✅ Email-based account linking prevents duplicates
3. ✅ OAuth endpoints validate all required fields
4. ✅ Random password generated for OAuth accounts
5. ✅ No shared passwords between OAuth providers

### General Security

1. ✅ All passwords must be at least 6 characters
2. ✅ Email validation before account creation
3. ✅ Phone number validation (10 digits)
4. ✅ Unique constraints on email, phone, OAuth IDs
5. ✅ Audit logging for admin actions

---

## 🛠️ API Endpoints Reference

### Authentication Endpoints

#### Regular User Login

```
POST /api/auth/login
Body: { emailOrPhone: string, password: string }
Response: { token: string, user: object }
```

#### Regular User Registration

```
POST /api/auth/register
Body: {
  name: string,
  email: string,
  phone: string (10 digits),
  password: string (6+ chars)
}
Response: { token: string, user: object }
```

#### Google OAuth

```
POST /api/auth/oauth/google
Body: { googleId: string, email: string, name: string, photoUrl?: string }
Response: { token: string, user: object }
```

#### GitHub OAuth

```
POST /api/auth/oauth/github
Body: { githubId: string, email: string, name: string, photoUrl?: string }
Response: { token: string, user: object }
```

#### LinkedIn OAuth

```
POST /api/auth/oauth/linkedin
Body: { linkedinId: string, email: string, name: string, photoUrl?: string }
Response: { token: string, user: object }
```

#### Admin Login

```
POST /api/admin/login
Body: { emailOrPhone: string, password: string }
Response: { token: string, admin: object }
Headers: Bearer token required for admin endpoints
```

#### Get Current User

```
GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { user: object }
```

---

## 🐛 Troubleshooting

### Admin Login Issues

**Problem**: "Invalid credentials" error

- ✅ Solution: Ensure seed script was run (`node scripts/seedAdminUser.js`)
- ✅ Solution: Check email/phone format
- ✅ Solution: Verify MongoDB connection

**Problem**: "Admin privileges required" error

- ✅ Solution: User account must have `admin` or `super_admin` role
- ✅ Solution: Use seed script to create proper admin account

**Problem**: Admin password not working

- ✅ Solution: Run seed script with `--reset` flag
- ✅ Solution: Check if password changed after first login

### OAuth Issues

**Problem**: "OAuth provider error" message

- ✅ Solution: Check OAuth provider credentials in .env
- ✅ Solution: Verify OAuth ID format matches provider
- ✅ Solution: Ensure email is valid

**Problem**: "Account already exists with this email"

- ✅ Solution: This is expected - OAuth links to existing account
- ✅ Solution: Try logging in with same email/password as before

**Problem**: OAuth buttons not appearing

- ✅ Solution: Check if frontend compiled successfully
- ✅ Solution: Clear browser cache and refresh
- ✅ Solution: Verify OAuth button code in Login.js and Register.js

---

## 📋 Deployment Checklist

- [ ] Run admin seed script on production: `node scripts/seedAdminUser.js`
- [ ] Change default admin password after first login
- [ ] Set strong JWT_SECRET in .env
- [ ] Configure real OAuth providers (Google, GitHub, LinkedIn)
- [ ] Set up CORS for production domain
- [ ] Enable HTTPS for production
- [ ] Test OAuth on production domain
- [ ] Verify admin login works
- [ ] Set up admin account backup
- [ ] Store admin credentials securely
- [ ] Enable 2FA for admin account
- [ ] Test user registration and OAuth signup
- [ ] Monitor audit logs for suspicious activity

---

## 📞 Support

For issues with:

- **Admin Setup**: Check seed script output and MongoDB connection
- **OAuth**: Verify provider credentials and frontend implementation
- **Security**: Review audit logs at `/admin/dashboard/logs`
- **General**: Check server logs and browser console

---

_Last Updated: March 9, 2026_
_Version: 1.0_
