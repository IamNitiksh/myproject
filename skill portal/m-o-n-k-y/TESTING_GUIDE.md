# Testing Guide: Themes, Auth & Hiring

## Part 1: Theme Testing

### Light Mode (Blue Accents)
1. Open browser to `http://localhost:3001`
2. Click theme selector in sidebar (☀️ icon area)
3. Select "Light"
4. **Verify:**
   - ✅ Background is pure white (#ffffff)
   - ✅ Text is dark/black (#0f172a)
   - ✅ Primary accent color is blue (#0284c7)
   - ✅ Icons are blue (not grayed out)
   - ✅ Sidebar items have blue highlight when hovered
   - ✅ Links and buttons are blue

### Soft Mode (Warm Gray with Blue Accents)
1. Click theme selector → Select "Soft"
2. **Verify:**
   - ✅ Background is warm light gray (#f8f7f5) - DIFFERENT from light mode
   - ✅ Text is dark (#1a1a1a)
   - ✅ Icons remain BLUE (#0284c7) - NOT black
   - ✅ Sidebar is white but page background is gray
   - ✅ More comfortable for reading (no glare)
   - ✅ Buttons and links still blue

### Dark Mode
1. Click theme selector → Select "Dark"
2. **Verify:**
   - ✅ Background is very dark
   - ✅ Text is light/white
   - ✅ Sidebar primary color is visible
   - ✅ All interactive elements visible

---

## Part 2: Authentication & Session Storage Testing

### Test 1: User Registration & Data Storage

**Steps:**
1. Go to `/auth/signup`
2. Fill form:
   - Name: "John Employer"
   - Email: "employer@test.com"
   - Password: "password123"
   - Role: "Employer"
3. Click "Sign Up"

**Verify Storage:**
1. Open Browser DevTools → Application → LocalStorage
2. Look for these keys:
   - `auth-user` → Should contain: `{"id":"..","email":"employer@test.com","name":"John Employer","userType":"employer","createdAt":"..."}`
   - `auth-access-token` → JWT token (long string)
   - `auth-refresh-token` → JWT token (long string)

3. Open MongoDB (if local) or check database:
   - Collection: `users`
   - Find user with email: `employer@test.com`
   - Verify: `role: "company"`, `name: "John Employer"`, `refreshTokens` array contains JWT

**Expected Result:** ✅ User appears in both localStorage AND MongoDB

---

### Test 2: Session Restoration

**Steps:**
1. After signup, note the user is logged in (appears in sidebar)
2. **Hard refresh** the page (Ctrl+Shift+R or Cmd+Shift+R)
3. Wait for page to load

**Verify:**
- ✅ User should still be logged in
- ✅ No redirect to login page
- ✅ Sidebar shows user name and email

**Explanation:** AuthProvider's `useEffect` reads localStorage and restores session on mount.

---

### Test 3: Token Expiry & Refresh (Advanced)

**Steps:**
1. Open DevTools → Application → LocalStorage
2. Manually edit `auth-access-token`:
   - Copy the JWT value
   - Decode it at [jwt.io](https://jwt.io) to see expiry time
3. Or simulate expiry:
   - Delete `auth-access-token` from localStorage
   - Try to use an authenticated feature (e.g., navigate to `/profile`)

**Verify:**
- If access token deleted and API called, system should auto-refresh and retry
- API call should succeed after auto-refresh
- New access token appears in localStorage

**Note:** Refresh token lasts 30 days, so you won't see auto-refresh within a single session unless manually testing.

---

## Part 3: Employer Hiring Functionality

### Test 1: Employer Can Create Jobs

**Setup:**
1. Sign up as Employer (if not already)
   - Email: `employer@test.com`
   - Role: "Employer"

2. Go to `/admin/hiring` (or look for Companies/Hiring link in sidebar)

**Steps:**
1. Look for "Create Job" button or form
2. Fill in:
   - Title: "Senior React Developer"
   - Description: "Build web apps using React"
   - Location: "New York, NY"
   - Salary: "$120,000"
3. Click "Post Job"

**Verify:**
- ✅ Job appears in list
- ✅ Job shows employer's name as company
- ✅ Job appears in `/api/jobs` GET response

**API Test (using Postman or curl):**
```bash
POST http://localhost:3001/api/jobs
Authorization: Bearer <employer-access-token>
Content-Type: application/json

{
  "title": "Senior React Developer",
  "description": "Build web apps using React",
  "location": "New York, NY",
  "salary": "$120,000"
}
```

**Expected Response:** ✅ 200 OK with job object containing company ID

---

### Test 2: Employer Cannot Post as Other Companies

**Verification:**
1. Get an employer's access token
2. Try to manually set `"company"` field in POST to a different company ID
3. Send to `/api/jobs`

**Expected:** ✅ Backend ignores provided company ID and uses token's user ID instead
- Line in code: `if (!data.company) data.company = auth.decoded.id;`

---

### Test 3: Only Employers Can Create Jobs

**Steps:**
1. Sign up as Jobseeker:
   - Email: `jobseeker@test.com`
   - Role: "Job Seeker"

2. Try to create job:
   - Via UI: No "Create Job" button should appear
   - Via API: Send POST to `/api/jobs` with jobseeker token

**Verify API Test:**
```bash
POST http://localhost:3001/api/jobs
Authorization: Bearer <jobseeker-access-token>
Content-Type: application/json

{
  "title": "Test",
  "description": "Test"
}
```

**Expected:** ❌ 401 Unauthorized with message: "Only employers can create jobs"

---

### Test 4: Sidebar Shows Correct Links for Employer

**Setup:** Logged in as Employer

**Verify Sidebar Contains:**
- ✅ Dashboard
- ✅ Jobs
- ✅ Applications
- ✅ **Companies** ← Only for employer
- ✅ Talent
- ✅ Messages
- ✅ Inbox
- ❌ Admin ← NOT visible (unless admin role)

**Setup:** Logged in as Jobseeker

**Verify Sidebar:**
- ✅ Same items BUT:
- ❌ **Companies** ← HIDDEN
- ❌ **Admin** ← HIDDEN

---

### Test 5: Jobseeker Can Apply to Job

**Setup:**
1. Jobseeker logged in
2. Job posted by employer (from Test 1)

**Steps:**
1. Go to `/search` or find job listing
2. Click "Apply" button on a job
3. Fill form (optional resume/cover letter)
4. Submit

**Verify:**
- ✅ Application created in MongoDB `applications` collection
- ✅ Application shows status: `"applied"`
- ✅ Applicant field references jobseeker's user ID
- ✅ Job field references the job ID

**API Test:**
```bash
POST http://localhost:3001/api/applications
Authorization: Bearer <jobseeker-access-token>
Content-Type: application/json

{
  "job": "<job-mongodb-id>",
  "resume": "My resume...",
  "coverLetter": "I'm interested..."
}
```

**Expected:** ✅ 200 OK with application object

---

### Test 6: Employer Can View Applications

**Setup:** Logged in as Employer who posted a job

**Steps:**
1. Go to `/applications` or employer dashboard
2. Should see applications from jobseekers

**Verify:**
- ✅ Shows all applications for jobs employer posted
- ✅ Can see applicant name, status, date applied
- ✅ Can filter by status (applied, reviewing, accepted, rejected)

---

## Part 4: Data Consistency Check

### Verify All Data Stored Correctly

**In MongoDB:**
```javascript
// Check users collection
db.users.findOne({ email: "employer@test.com" })
// Should have: { _id, name, email, role: "company", refreshTokens: [...], createdAt }

// Check jobs collection
db.jobs.findOne({})
// Should have: { _id, title, description, company: ObjectId, location, salary, createdAt }

// Check applications collection
db.applications.findOne({})
// Should have: { _id, applicant: ObjectId, job: ObjectId, status: "applied", createdAt }
```

**In Browser LocalStorage:**
```javascript
// In DevTools Console:
console.log(JSON.parse(localStorage.getItem("auth-user")))
// Should show: { id, email, name, userType, createdAt }

console.log(localStorage.getItem("auth-access-token"))
// Should show JWT token string

console.log(localStorage.getItem("auth-refresh-token"))
// Should show JWT token string
```

---

## Part 5: Logout Test

**Steps:**
1. Logged in as any user
2. Click "Sign Out" button in sidebar
3. Observe page behavior

**Verify:**
- ✅ User redirected to login page
- ✅ localStorage cleared:
  - `auth-user` → removed
  - `auth-access-token` → removed
  - `auth-refresh-token` → removed
- ✅ Cannot access protected pages (e.g., `/profile`, `/applications`)
- ✅ Trying to go to `/dashboard/employer` redirects to `/auth`

---

## Part 6: Theme Persistence

**Steps:**
1. Set theme to "Soft"
2. Hard refresh page (Ctrl+Shift+R)
3. Close and reopen browser

**Verify:**
- ✅ Theme remains "Soft"
- ✅ Preference stored in localStorage (via next-themes)

**Note:** This is handled by `next-themes`, no manual setup needed.

---

## Quick Postman Collection

Copy this into Postman as a collection:

```json
{
  "info": {
    "name": "Monky Job Portal API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Sign Up (Employer)",
      "request": {
        "method": "POST",
        "url": "http://localhost:3001/api/auth",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "raw": "{\"action\":\"signup\",\"name\":\"John Employer\",\"email\":\"employer@test.com\",\"password\":\"pass123\",\"role\":\"company\"}"
        }
      }
    },
    {
      "name": "Sign Up (Jobseeker)",
      "request": {
        "method": "POST",
        "url": "http://localhost:3001/api/auth",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "raw": "{\"action\":\"signup\",\"name\":\"Jane Seeker\",\"email\":\"seeker@test.com\",\"password\":\"pass123\",\"role\":\"student\"}"
        }
      }
    },
    {
      "name": "Create Job (Employer Only)",
      "request": {
        "method": "POST",
        "url": "http://localhost:3001/api/jobs",
        "header": [
          {"key": "Authorization", "value": "Bearer {{employer_token}}"},
          {"key": "Content-Type", "value": "application/json"}
        ],
        "body": {
          "raw": "{\"title\":\"Senior Developer\",\"description\":\"Build great things\",\"location\":\"NYC\",\"salary\":\"$120k\"}"
        }
      }
    },
    {
      "name": "Get All Jobs",
      "request": {
        "method": "GET",
        "url": "http://localhost:3001/api/jobs"
      }
    }
  ]
}
```

---

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| Theme doesn't change | next-themes not loaded | Verify `ThemeProvider` wraps app in `layout.tsx` |
| Icons black in soft mode | CSS variable wrong | Check `--primary: #0284c7` in `.soft` class |
| Light/Soft look same | CSS not updated | Hard refresh (Ctrl+Shift+R) to clear CSS cache |
| User not stored | localStorage quota exceeded | Check browser storage settings, clear old data |
| Can't create job as employer | Role not "company" in JWT | Check that signup sets role correctly, verify MongoDB |
| Token not refreshing | Refresh token expired | Tokens last 30 days. Re-login if >30 days old |
| Jobseeker can create jobs | Role check not working | Verify `/api/jobs` has `ensureRole(['company', 'admin'])` |

---

Last Updated: December 6, 2025
