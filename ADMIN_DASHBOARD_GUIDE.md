# Admin Dashboard Implementation Guide

## Overview

The comprehensive Admin Dashboard for the Guider platform provides administrators with a centralized control system to manage all platform modules including Coding Practice, Interview Questions, Users, Learning Content, and more.

---

## ✨ Features

### 1. **Admin Authentication**

- Secure JWT-based login system
- Role-based access control (Admin, Moderator, Super Admin)
- Protected admin routes
- Admin action audit trail

### 2. **Dashboard Overview**

- Real-time statistics:
  - Total Users
  - Total Coding Problems
  - Total Interview Questions
  - Total Submissions
  - Active Users count
  - User retention percentage
- Analytics charts:
  - User distribution by role
  - Problem difficulty distribution
  - Interview question categories
  - 30-day activity trend

### 3. **Coding Problems Management**

- **CRUD Operations:**
  - Create new problems with title, description, difficulty, tags
  - Edit existing problems
  - Delete problems (Super Admin only)
  - View detailed problem information
- **Advanced Features:**
  - Filter by difficulty (Easy, Medium, Hard)
  - Search by title or tags
  - Pagination support
  - Set time and memory limits
  - Manage test cases

### 4. **Interview Questions Management**

- **CRUD Operations:**
  - Create questions with multiple fields
  - Edit/delete questions
  - Manage categories and difficulty levels
- **Supported Fields:**
  - Question text
  - Category (Technical, HR, Behavioral, System Design)
  - Difficulty level
  - Sample answer
  - Key points
  - Tips for solving
  - Company tags
- **Filtering:**
  - Search by question text
  - Filter by category
  - Filter by difficulty
  - Filter by company

### 5. **Users Management**

- **User Control:**
  - View all users with pagination
  - Search users by name, email, or phone
  - Filter by role (jobseeker, recruiter, admin, moderator)
  - Edit user roles
  - Ban/Unban users
  - Delete user accounts (Super Admin only)
- **User Statistics:**
  - User count by role
  - Account status tracking
  - Last login information
  - Account creation date

### 6. **Bulk Data Upload**

- **Supported Formats:** JSON and CSV
- **Data Types:**
  - Coding Problems
  - Interview Questions
  - Learning Content
- **Features:**
  - Validate data before import
  - Detailed error reporting
  - Download sample templates
  - Batch insert records
  - Error handling for invalid records

### 7. **Admin Logs (Super Admin Only)**

- Comprehensive audit trail of all administrative actions
- Track:
  - Administrator who made the action
  - Type of action (CREATE, UPDATE, DELETE, BULK_UPLOAD)
  - Target entity and ID
  - Timestamp
  - Additional details about the change

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 14
- MongoDB running locally or on a server
- Admin user account with appropriate role

### Initial Setup

#### 1. **Create a Super Admin User**

Connect to MongoDB and run:

```javascript
db.users.insertOne({
  name: "Admin",
  email: "admin@guider.com",
  phone: "1234567890",
  password: "$2a$10/...", // bcrypted password for "password123"
  role: "super_admin",
  adminLevel: "super_admin",
  permissions: ["manage_all"],
  isActive: true,
  createdAt: new Date(),
});
```

Or use the debug endpoint to set a user as admin:

```bash
POST http://localhost:5000/api/auth/debug/set-role
Body: {
  "userId": "USER_ID_HERE",
  "role": "admin"
}
```

#### 2. **Access Admin Dashboard**

- Navigate to: `http://localhost:3000/admin/login`
- Login with admin credentials
- Redirects to `/admin/dashboard`

---

## 📋 Bulk Upload Format

### Coding Problems JSON Format

```json
{
  "problems": [
    {
      "title": "Two Sum",
      "description": "Find two numbers that add up to target",
      "difficulty": "Easy",
      "tags": "Array,Hashing",
      "timeLimit": 1,
      "memoryLimit": 256
    }
  ]
}
```

### Coding Problems CSV Format

```csv
title,description,difficulty,tags,timeLimit,memoryLimit
Two Sum,Find two numbers that add up to target,Easy,Array;Hashing,1,256
Three Sum,Find three numbers that add up to target,Medium,Array;TwoPointers,2,512
```

### Interview Questions JSON Format

```json
{
  "questions": [
    {
      "question": "Tell me about yourself",
      "category": "HR Interview Questions",
      "difficulty": "Easy",
      "sampleAnswer": "I am a software engineer with...",
      "company": "Google",
      "keyPoints": ["Be concise", "Highlight achievements"],
      "tips": ["Start with current role", "Connect to job"]
    }
  ]
}
```

### Interview Questions CSV Format

```csv
question,category,difficulty,sampleAnswer,company,keyPoints
Tell me about yourself,HR Interview Questions,Easy,I am a software engineer...,Google,Be concise;Highlight achievements
```

---

## 🔐 Role-Based Permissions

### Admin

- ✅ Create/Read/Update Coding Problems
- ✅ Create/Read/Update Interview Questions
- ✅ Manage Users (view, edit role, ban/unban)
- ✅ Bulk upload data
- ✅ View analytics
- ❌ Delete entities (Super Admin only)
- ❌ View audit logs
- ❌ Manage admins

### Moderator

- ✅ Create/Read/Update Coding Problems
- ✅ Create/Read/Update Interview Questions
- ✅ View Users
- ✅ View analytics
- ❌ Edit user roles
- ❌ Bulk operations
- ❌ Delete entities

### Super Admin

- ✅ All permissions
- ✅ Delete any entity
- ✅ Manage other admins
- ✅ View audit logs
- ✅ Change admin roles and permissions
- ✅ Create new admin accounts

---

## 🔌 API Endpoints

### Authentication

- `POST /api/admin/login` - Admin login
- `GET /api/admin/me` - Get current admin info

### Analytics

- `GET /api/admin/analytics/overview` - Dashboard overview stats
- `GET /api/admin/analytics/detailed` - Detailed analytics

### Coding Problems

- `GET /api/admin/problems` - List all problems
- `GET /api/admin/problems/:id` - Get single problem
- `POST /api/admin/problems` - Create problem
- `PUT /api/admin/problems/:id` - Update problem
- `DELETE /api/admin/problems/:id` - Delete problem (Super Admin)

### Interview Questions

- `GET /api/admin/questions` - List all questions
- `GET /api/admin/questions/:id` - Get single question
- `POST /api/admin/questions` - Create question
- `PUT /api/admin/questions/:id` - Update question
- `DELETE /api/admin/questions/:id` - Delete question (Super Admin)

### Users

- `GET /api/admin/users` - List users with pagination
- `GET /api/admin/users/:id` - Get user details
- `PUT /api/admin/users/:id` - Update user
- `PATCH /api/admin/users/:id/status` - Ban/Unban user
- `DELETE /api/admin/users/:id` - Delete user (Super Admin)

### Bulk Upload

- `POST /api/admin/bulk-upload` - Upload bulk data
- `GET /api/admin/bulk-upload/template/:type` - Download template

### Admin Management (Super Admin)

- `GET /api/admin/admins` - List all admins
- `POST /api/admin/admins` - Create admin
- `PUT /api/admin/admins/:id/permissions` - Update admin permissions
- `DELETE /api/admin/admins/:id` - Delete admin

### Logs (Super Admin)

- `GET /api/admin/logs` - View admin action logs

---

## 📊 Dashboard Statistics

### Overview Cards

- **Total Users**: Count of all registered users
- **Coding Problems**: Count of all coding problems in database
- **Interview Questions**: Count of all interview questions
- **Total Submissions**: Count of all user submissions
- **Active Users**: Users active in last 7 days
- **Active Users %**: Percentage of active vs total users

### Charts

1. **User Distribution**
   - Shows count by role (jobseeker, recruiter, admin)

2. **Problem Difficulty Distribution**
   - Shows Easy, Medium, Hard problem counts

3. **Interview Question Categories**
   - Shows questions by category type

4. **Activity Trend**
   - Last 30 days user registration trend

---

## 🛠️ Troubleshooting

### Issue: Admin login fails

**Solution:**

1. Verify admin user exists in database
2. Check that user role is 'admin', 'moderator', or 'super_admin'
3. Ensure JWT_SECRET environment variable is set

### Issue: Bulk upload fails

**Solution:**

1. Validate JSON/CSV format matches template
2. Check for missing required fields
3. Ensure data types are correct
4. Review error messages in upload result

### Issue: Can't delete items

**Solution:**

- Only Super Admin can delete items
- Check user role in database
- Verify permissions are set correctly

### Issue: Analytics not loading

**Solution:**

1. Check backend server is running
2. Verify MongoDB connection
3. Check browser console for errors
4. Ensure admin token is valid

---

## 🔄 Database Models

### User Model Fields (Admin-Related)

```javascript
{
  role: String, // 'admin', 'moderator', 'super_admin'
  adminLevel: String,
  permissions: [String],
  lastAdminAction: Date,
  adminActionLog: [{
    action: String,
    target: String,
    timestamp: Date,
    details: Object
  }]
}
```

### API Response Format

All admin API responses follow standard format:

```javascript
{
  success: true/false,
  message: "Operation result message",
  data: { /* actual data */ },
  errors: [ /* if any */ ]
}
```

---

## 📱 UI/UX Features

### Responsive Design

- Desktop: Full sidebar with all features
- Tablet: Sidebar collapses, main content full-width
- Mobile: Bottom navigation, stacked layout

### Accessibility

- ARIA labels for all interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG standards
- Focus indicators on all interactive elements

### User Feedback

- Toast notifications for success/error
- Loading spinners for async operations
- Confirmation dialogs for destructive actions
- Disabled state for buttons during operations

---

## 📝 Example Workflows

### Adding Coding Problems Manually

1. Go to Admin Dashboard → Coding Problems
2. Click "+ Add Problem"
3. Fill in problem details
4. Set difficulty, time/memory limits, tags
5. Click "Create Problem"

### Bulk Uploading Interview Questions

1. Download the JSON template
2. Edit template with your questions
3. Go to Admin Dashboard → Bulk Upload
4. Select "Interview Questions" as data type
5. Choose your JSON file
6. Click "Upload & Import"
7. Review results and error report

### Managing Global User Roles

1. Go to Admin Dashboard → Users
2. Search for specific user
3. Click "Edit" button
4. Change role from dropdown
5. Click "Save"
6. Changes are logged in audit trail

---

## 🚨 Security Considerations

1. **Authentication**: JWT tokens expire after 7 days
2. **Authorization**: Role-based access control prevents unauthorized actions
3. **Audit Trail**: All admin actions are logged with timestamp and details
4. **Password**: Admin passwords are bcrypted before storage
5. **Validation**: All inputs are validated on backend
6. **Rate Limiting**: API endpoints have rate limiting (1000 requests per 15 min)

---

## 📞 Support

For issues or questions about the Admin Dashboard:

1. Check the Troubleshooting section above
2. Review API endpoint documentation
3. Check browser console for errors
4. Check server logs for backend errors
5. Verify database connection and data integrity

---

## Version History

- **v1.0** (Current)
  - Initial admin dashboard release
  - CRUD operations for problems and questions
  - User management
  - Bulk upload with JSON/CSV support
  - Analytics and dashboard
  - Audit logs

---

## Future Enhancements

- [ ] Learning Content Management UI
- [ ] Contests Management
- [ ] Advanced reporting
- [ ] Email notifications for bulk operations
- [ ] API key management for external integrations
- [ ] Admin dashboard customization
- [ ] Dark mode support
- [ ] Multi-language support
