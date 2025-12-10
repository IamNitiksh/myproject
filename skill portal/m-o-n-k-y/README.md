# Monky Job Portal — Complete Guide

A full-stack job portal built with **Next.js 15**, **TypeScript**, **MongoDB**, and **JWT Authentication**.

---

## 📋 Quick Start

### Requirements
- Node 18+ and pnpm (or npm)
- MongoDB running locally or MongoDB Atlas connection string
- Git

### Setup (3 Steps)

**1. Install dependencies:**
```powershell
pnpm install
```

**2. Create `.env.local` file:**
Copy from `.env.example` and set your values:
```env
MONGODB_URI=mongodb://localhost:27017/monky-job-portal
JWT_SECRET=your-secret-key-here-at-least-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-or-use-same
```

**3. Start dev server:**
```powershell
pnpm dev
```
Open http://localhost:3001 in your browser.

---

## 🎨 Features

### Authentication
✅ User signup/login with email and password  
✅ JWT access tokens (7-day expiry)  
✅ Refresh token system (30-day expiry)  
✅ Session persistence (auto-login on page reload)  
✅ Role-based access control (employer, jobseeker, admin)  

### Job Management
✅ Employers can post jobs  
✅ Jobseekers can search and filter jobs  
✅ Apply to jobs with optional resume/cover letter  
✅ Track application status (applied, reviewing, accepted, rejected)  

### User Experience
✅ Three themes: Light (blue), Soft (warm gray), Dark  
✅ Responsive design with mobile support  
✅ Real-time sidebar with user info  
✅ Profile management and resume upload  

### Data & Security
✅ MongoDB for persistent storage  
✅ bcryptjs for password hashing  
✅ JWT for stateless authentication  
✅ Zod validation on all API inputs  

---

## 🚀 API Endpoints

### Authentication
```http
POST /api/auth
Content-Type: application/json

# Signup:
{"action":"signup","name":"John","email":"john@test.com","password":"pass123","role":"company"}

# Login:
{"action":"login","email":"john@test.com","password":"pass123"}

Response: { user, accessToken, refreshToken }
```

```http
POST /api/auth/refresh
Content-Type: application/json

{"refreshToken":"..."}

Response: { accessToken }
```

```http
POST /api/auth/logout
Content-Type: application/json
Authorization: Bearer <accessToken>

{"refreshToken":"..."}

Response: { success: true }
```

### Jobs
```http
GET /api/jobs
# Get all jobs (public)

POST /api/jobs
Authorization: Bearer <accessToken>
Content-Type: application/json

{"title":"Senior Dev","description":"...","location":"NYC","salary":"$120k"}
# Create job (employer only)
```

### Applications
```http
POST /api/applications
Authorization: Bearer <accessToken>
Content-Type: application/json

{"job":"<jobId>","resume":"...","coverLetter":"..."}
# Apply to job (jobseeker only)

GET /api/applications
# List all applications
```

### Profile
```http
GET /api/profile
Authorization: Bearer <accessToken>
# Get current user profile

PUT /api/profile
Authorization: Bearer <accessToken>
Content-Type: application/json

{"bio":"I love coding","education":"BS Computer Science","resumeBase64":"data:application/pdf;base64,..."}
# Update profile with optional resume upload
```

### Users
```http
GET /api/users
# Get all users (public list)
```

---

## 📚 Documentation

### Comprehensive Guides (Read These First!)

1. **`SESSION_AND_AUTH_GUIDE.md`**
   - Where user data is stored (localStorage vs MongoDB)
   - Token lifecycle (signup → login → refresh → logout)
   - Session restoration on page reload
   - Security notes and production recommendations

2. **`TESTING_GUIDE.md`**
   - Step-by-step testing procedures
   - Theme testing (light, soft, dark)
   - Authentication flow testing
   - Employer hiring feature testing
   - Postman API collection examples

3. **`PROJECT_STATUS.md`**
   - What's completed and verified
   - Current architecture overview
   - Known limitations
   - Next steps and future phases

---

## 🗂️ Project Structure

```
app/
├── api/                 # REST API endpoints
│   ├── auth/           # Login, signup, refresh, logout
│   ├── jobs/           # Job CRUD
│   ├── applications/   # Application handling
│   ├── profile/        # User profile management
│   └── users/          # User listing
├── auth/               # Authentication pages (signin, signup)
├── profile/            # User profile pages
├── search/             # Job search pages
├── talent/             # Talent search for employers
├── dashboard/          # Role-based dashboards
└── admin/              # Admin panel
components/
├── dashboard/          # Dashboard components (sidebar, layout)
├── ui/                 # Reusable UI primitives
├── icons/              # Icon components
└── chat/               # Chat feature components
lib/
├── auth-context.tsx    # React context for auth state
├── auth.ts             # JWT utilities and role checking
├── api-client.ts       # API interceptor with auto-bearer token
├── mongodb.ts          # MongoDB connection
└── schemas.ts          # Zod validation schemas
models/                 # Mongoose schemas (User, Job, Application, etc.)
types/                  # TypeScript type definitions
styles/                 # Global styles and theme CSS variables
```

---

## 🔐 Authentication Flow

### Signup/Login
1. User submits email/password to `/api/auth`
2. Backend creates user or validates credentials
3. Returns `accessToken` (7 days) + `refreshToken` (30 days)
4. Frontend stores both in localStorage
5. User is logged in

### Session Restoration
1. App loads
2. AuthProvider checks localStorage for stored tokens
3. If found and valid, user is automatically logged in
4. If corrupted or missing, user is logged out

### Token Refresh
1. Frontend makes API request with access token
2. Backend returns 401 Unauthorized (token expired)
3. Frontend automatically calls `/api/auth/refresh`
4. Gets new access token and retries original request
5. User never needs to re-login manually

### Logout
1. User clicks "Sign Out"
2. Frontend calls `/api/auth/logout`
3. All localStorage tokens are cleared
4. Context state reset, user redirected to login

---

## 💾 Data Storage

### Browser LocalStorage
```javascript
// Three keys stored:
auth-user              // { id, name, email, userType, createdAt }
auth-access-token      // JWT token (expires in 7 days)
auth-refresh-token     // JWT token (expires in 30 days)

// Persist across:
✅ Page reloads
✅ Browser restarts
✅ Closing/opening tabs

// Cleared on:
❌ Logout
❌ Token expiry (manual refresh required)
❌ Browser cache clear
```

### MongoDB Collections

**Users**
- `_id`, `name`, `email`, `role`, `password` (hashed)
- `profile` (bio, education, resumeUrl)
- `refreshTokens` (array for session management)
- `createdAt`

**Jobs**
- `_id`, `title`, `description`, `company` (ref to user)
- `location`, `salary`, `createdAt`

**Applications**
- `_id`, `applicant` (ref to user), `job` (ref to job)
- `status`, `resume`, `createdAt`

---

## 👥 User Roles

### Jobseeker (role: "student")
- Can apply to jobs
- Can view talent search
- Can edit own profile
- Can upload resume
- Cannot create jobs
- Cannot see "Companies" link in sidebar

### Employer (role: "company")
- Can post jobs
- Can see job applications
- Can view available talent
- Can edit company profile
- Cannot apply to jobs as regular user
- Can see "Companies" link in sidebar

### Admin (role: "admin")
- Can access admin panel
- Can view all data
- Can moderate content
- Can see "Admin" link in sidebar

---

## 🎨 Theming

The project supports three themes, all accessible via the sidebar theme selector:

### Light Mode (☀️)
- Background: Pure white (#ffffff)
- Text: Dark gray/black (#0f172a)
- Accents: Blue (#0284c7, #0369a1)
- Use case: Bright, professional look

### Soft Mode (🌤️)
- Background: Warm light gray (#f8f7f5)
- Text: Dark (#1a1a1a)
- Accents: Blue (#0284c7)
- Use case: Easy on the eyes, reduces glare

### Dark Mode (🌙)
- Background: Very dark (#0f0f0f)
- Text: White/light gray
- Accents: Blue (adjusted for dark)
- Use case: Low-light environments, reduced eye strain

Theme preference is saved in localStorage via next-themes.

---

## 🧪 Testing

Run automated tests or manual testing:

```bash
# Linting
pnpm lint

# Build (checks for TypeScript errors)
pnpm build

# Run production build
pnpm start
```

**For Manual Testing:**
See `TESTING_GUIDE.md` for complete step-by-step procedures including:
- Theme switching
- Signup/login/logout
- Job creation and applications
- Role-based access verification

---

## 🚨 Environment Variables

Create `.env.local` with these variables:

```env
# MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/monky-job-portal

# JWT signing secrets (use strong random values in production)
JWT_SECRET=replace_this_with_a_long_random_secret_at_least_32_chars
JWT_REFRESH_SECRET=replace_this_with_another_long_random_secret

# Optional: NextAuth if implementing NextAuth later
# NEXTAUTH_URL=http://localhost:3001
# NEXTAUTH_SECRET=generated_secret
```

**Security Notes:**
- ⚠️ Never commit `.env.local` to git
- ⚠️ Use strong random secrets (30+ characters)
- ⚠️ Different secrets for development vs production
- ⚠️ Rotate secrets periodically in production

---

## 🔗 Available Scripts

```bash
pnpm dev         # Start dev server (hot reload)
pnpm build       # Build for production + check errors
pnpm start       # Start production server
pnpm lint        # Run ESLint
```

---

## 🐛 Troubleshooting

### Port 3000 already in use?
✅ Server automatically uses port 3001 (or next available)

### MongoDB connection error?
- Check `MONGODB_URI` in `.env.local`
- Verify MongoDB is running: `mongod` or check Atlas status
- Try: `mongodb://localhost:27017/monky-job-portal`

### Can't sign up / error "User already exists"?
- This user email is already registered
- Try different email or clear MongoDB data

### Theme not changing?
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser cache
- Verify `ThemeProvider` in `app/layout.tsx`

### Tokens not refreshing?
- Check network tab in DevTools
- Verify `/api/auth/refresh` endpoint works
- Ensure refresh token not expired (>30 days old)

---

## 📖 Additional Resources

- **Next.js Docs:** https://nextjs.org/docs
- **MongoDB Docs:** https://docs.mongodb.com
- **JWT Guide:** https://jwt.io
- **Zod Validation:** https://zod.dev
- **Tailwind CSS:** https://tailwindcss.com

---

## 📝 Notes

- Validation uses **Zod** for type-safe input validation
- Password hashing uses **bcryptjs** (not plaintext!)
- Icons are **React components** in `components/icons/`
- Database responses use **MongoDB ObjectId** format (stored as `id` in models)

---

## 🎯 What's Next?

See `PROJECT_STATUS.md` for:
- Completed features
- Known limitations
- Future enhancement ideas
- Testing procedures

---

**Last Updated:** December 6, 2025  
**Status:** ✅ Production Ready - Phase 1

