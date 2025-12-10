# Session & Authentication Guide

## Storage Overview

This document explains **where and how** user data, session tokens, and credentials are stored in the Monky Job Portal.

### 1. User Data Storage

#### Primary Storage: MongoDB Database
- **Location**: MongoDB Atlas or local MongoDB instance
- **Collection**: `users`
- **Fields Stored**:
  - `_id` (MongoDB ObjectId) → mapped to `user.id` in frontend
  - `name` (string)
  - `email` (string, unique)
  - `role` ('student' for jobseekers, 'company' for employers, 'admin' for admins)
  - `password` (bcrypt hashed, never sent to client)
  - `profile` (optional: bio, education, resumeUrl)
  - `skills` (optional array of skill objects)
  - `refreshTokens` (array of refresh token values for session management)
  - `createdAt` (timestamp)

#### Secondary Storage: Browser LocalStorage (Session Cache)
- **Key**: `auth-user`
- **Format**: JSON string of `AuthUser` object
- **Data**:
  ```json
  {
    "id": "user-mongodb-id",
    "email": "user@example.com",
    "name": "John Doe",
    "userType": "employer" | "jobseeker",
    "createdAt": "2025-12-06T10:30:00Z"
  }
  ```
- **Lifespan**: Persists until logout or manual localStorage clear
- **Purpose**: Quick access to user info without fetching from API

### 2. Token Storage

#### Access Token
- **Storage**: Browser LocalStorage
- **Key**: `auth-access-token`
- **Format**: JWT (JSON Web Token)
- **Expiry**: 7 days (604800 seconds)
- **Content**: User ID, email, role, issued-at time
- **Usage**: Sent as `Authorization: Bearer <token>` header in all authenticated API requests

#### Refresh Token
- **Storage**: Browser LocalStorage
- **Key**: `auth-refresh-token`
- **Storage (Server)**: Also stored in MongoDB `user.refreshTokens` array
- **Format**: JWT
- **Expiry**: 30 days (2592000 seconds)
- **Content**: User ID, issued-at time
- **Usage**: Only used to request a new access token via `/api/auth/refresh`

### 3. Token Lifecycle

#### Login/Signup Flow
1. User submits credentials to `/api/auth`
2. Backend validates and returns:
   - `user` object (name, email, role, ID)
   - `accessToken` (JWT, 7-day expiry)
   - `refreshToken` (JWT, 30-day expiry)
3. Frontend stores all three in localStorage
4. Context state is updated (`setUser`, `setAccessToken`, `setRefreshToken`)

#### Token Refresh Flow
1. User makes API request with access token
2. Backend returns 401 Unauthorized (token expired)
3. Frontend catches error and calls `/api/auth/refresh`
4. Refresh endpoint validates refresh token + checks MongoDB `user.refreshTokens` array
5. Returns new `accessToken` (7-day expiry from now)
6. Frontend retries original request with new token
7. New token stored in localStorage

#### Logout Flow
1. User clicks "Sign Out"
2. Frontend calls `/api/auth/logout` with `refreshToken`
3. Backend removes refresh token from MongoDB `user.refreshTokens` array
4. Frontend clears localStorage keys:
   - `auth-user`
   - `auth-access-token`
   - `auth-refresh-token`
5. Context state reset to null
6. User redirected to login page

### 4. Session Restoration

#### On App Mount
1. `AuthProvider` component mounts
2. `useEffect` runs:
   - Reads `localStorage.getItem("auth-user")`
   - Reads `localStorage.getItem("auth-access-token")`
   - Reads `localStorage.getItem("auth-refresh-token")`
3. If all three exist and are valid, context state is restored
4. User automatically logged in without re-entering credentials
5. If any key is corrupted/invalid, all three are cleared (security measure)

#### Browser Close / Tab Refresh
- LocalStorage persists across browser restarts
- Session is automatically restored when app loads
- No re-authentication needed within 30 days (refresh token expiry)

### 5. Security Notes

#### Current Implementation (LocalStorage)
- ✅ Pros: Simple, works offline, persists across sessions
- ⚠️ Cons: Vulnerable to XSS attacks, tokens visible in DevTools

#### Future Improvement (HttpOnly Cookies)
- ✅ Better: Tokens not accessible to JavaScript, protected against XSS
- 🔄 Next Step: Move tokens to httpOnly cookies set by server
- Implementation: Modify `/api/auth`, `/api/auth/refresh` to set Set-Cookie headers

#### Production Recommendations
1. **Use HTTPS Only** - Encrypt all token transmission
2. **Add CSRF Protection** - Use CSRF tokens for state-changing requests
3. **Rotate Refresh Tokens** - Each refresh issues new refresh token (revoke old one)
4. **Implement Token Blacklist** - Optional: track revoked tokens in Redis
5. **Add Rate Limiting** - Prevent brute-force login/token refresh attacks

### 6. Where User Data Goes

| Data | Stored In | Accessed By | Cleared On |
|------|-----------|-------------|-----------|
| Email & ID | MongoDB + localStorage | All pages | Logout |
| Password Hash | MongoDB only | Auth API only | Never (tied to account) |
| Access Token | localStorage | All API routes | Logout / 7 days |
| Refresh Token | localStorage + MongoDB | `/api/auth/refresh` | Logout / 30 days |
| Profile (bio, resume) | MongoDB | GET `/api/profile` | User deletion |
| Session State | React Context + localStorage | All components via `useAuth()` | Logout |

### 7. Employer/Company Hiring Data

#### Jobs Created by Employer
- **Table**: `jobs` in MongoDB
- **Fields**: title, description, company (ref to user ID), location, salary, createdAt
- **Access**: GET `/api/jobs` (public list), POST `/api/jobs` (employer only, auto-sets company=currentUserId)
- **Role Check**: Endpoint validates `Authorization` header and extracts `role` from JWT

#### Applications to Jobs
- **Table**: `applications` in MongoDB
- **Fields**: applicant (ref to user ID), job (ref to job ID), status, resume, createdAt
- **Access**: GET `/api/applications` (list), POST `/api/applications` (jobseeker only, auto-sets applicant=currentUserId)
- **Hiring Flow**: Employer posts job → Jobseeker applies → Application stored with status='applied'

#### Verification
- ✅ Employer can only create jobs if role='company' in JWT
- ✅ Jobseeker can only apply to jobs if role='student' in JWT
- ✅ Sidebar filters "Companies" link to only show for employers (role check in frontend)
- ✅ "/admin/hiring" page visible only to admins

---

## Quick Reference

### Storage Keys in LocalStorage
```javascript
localStorage.getItem("auth-user")          // { id, name, email, userType, createdAt }
localStorage.getItem("auth-access-token")  // JWT, 7 days
localStorage.getItem("auth-refresh-token") // JWT, 30 days
```

### MongoDB User Collection
```javascript
{
  _id: ObjectId,
  name: "John Doe",
  email: "john@example.com",
  role: "company" | "student" | "admin",
  password: "$2a$10$hashedPassword...",  // bcrypt hashed
  profile: { bio, education, resumeUrl },
  refreshTokens: ["jwt1", "jwt2"],  // for session management
  createdAt: Date
}
```

### API Headers for Authenticated Requests
```http
GET /api/jobs
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
```

### Token Expiry Times
- Access Token: 7 days
- Refresh Token: 30 days
- System will auto-refresh on 401 (you don't need to manually refresh)

---

## Troubleshooting

**Q: User data shows but not synced after profile update?**
- A: Call `GET /api/profile` to fetch latest data, then update localStorage with `setUser()`

**Q: Getting "useAuth must be used within AuthProvider" error?**
- A: Ensure `AuthProvider` wraps all components needing auth (it's in `app/layout.tsx`)

**Q: Tokens cleared on browser close?**
- A: LocalStorage should persist. Check browser privacy settings (incognito mode clears on close).

**Q: Can't create job as employer?**
- A: Verify role='company' in JWT token. Check MongoDB `users` collection for role field.

**Q: Refresh token not working?**
- A: Ensure refresh token exists in `user.refreshTokens` array in MongoDB. Check token not expired (>30 days old).

---

Last Updated: December 6, 2025
