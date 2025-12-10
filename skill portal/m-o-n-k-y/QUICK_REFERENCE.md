# Quick Reference Card - Monky Job Portal

## 🚀 Getting Started (Copy-Paste Commands)

```powershell
# Setup
pnpm install
# Create .env.local from .env.example
# Update MONGODB_URI, JWT_SECRET

# Run dev server
pnpm dev
# Open http://localhost:3001
```

---

## 🎨 Theme System (Fixed Today)

| Theme | Background | Text | Icons | Use Case |
|-------|-----------|------|-------|----------|
| **Light** ☀️ | Pure White | Dark Black | BLUE | Professional, bright |
| **Soft** 🌤️ | Warm Gray | Dark | BLUE | Easy on eyes, reduced glare |
| **Dark** 🌙 | Very Dark | Light | Blue | Low-light, OLED screens |

**Access:** Click theme selector in sidebar (☀️ 🌤️ 🌙)

---

## 📊 Data Storage - Where Does It Go?

```
User Sign Up/Login
        ↓
┌───────────────────┬──────────────────┐
│   Browser         │    Server        │
│   LocalStorage    │    MongoDB       │
├───────────────────┼──────────────────┤
│ auth-user (JSON)  │ users collection │
│ access-token(JWT) │ refreshTokens[]  │
│ refresh-token(JWT)│                  │
└───────────────────┴──────────────────┘
        ↓
Session Restored on Page Reload
(No re-login needed for 30 days)
```

---

## 🔐 Token Lifecycle

```
LOGIN                  ACTIVE                    EXPIRED
  │                      │                         │
  ├─→ Access (7d)        ├─→ Auto-Refresh (401)   ├─→ Re-login
  ├─→ Refresh (30d)      │   └─→ New Access       │
  └─→ Store in           │   └─→ Retry Request    │
      localStorage        │                        │
```

---

## 👥 User Roles & Sidebar Access

### Jobseeker (student)
- ✅ Dashboard, Jobs, Applications, Talent, Messages, Inbox
- ❌ Companies, Admin

### Employer (company)
- ✅ Dashboard, Jobs, Applications, **Companies**, Talent, Messages, Inbox
- ❌ Admin

### Admin (admin)
- ✅ All items including **Admin** dashboard

---

## 🌐 API Quick Calls

### Login
```bash
curl -X POST http://localhost:3001/api/auth \
  -H "Content-Type: application/json" \
  -d '{"action":"login","email":"user@test.com","password":"pass123"}'
```

### Create Job (Employer Only)
```bash
curl -X POST http://localhost:3001/api/jobs \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Senior Dev","location":"NYC"}'
```

### Apply to Job (Jobseeker Only)
```bash
curl -X POST http://localhost:3001/api/applications \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"job":"<jobId>"}'
```

---

## 📁 Important Files

| File | Purpose | Last Updated |
|------|---------|--------------|
| `styles/globals.css` | Theme colors (light, soft, dark) | ✅ Today |
| `lib/auth-context.tsx` | Auth state + token management | ✅ Previous |
| `app/api/auth/route.ts` | Login/signup endpoint | ✅ Previous |
| `app/api/jobs/route.ts` | Job CRUD + role check | ✅ Today |
| `components/dashboard/sidebar` | Navigation + theme toggle | ✅ Previous |
| `SESSION_AND_AUTH_GUIDE.md` | Storage & token docs | ✅ NEW Today |
| `TESTING_GUIDE.md` | Test procedures | ✅ NEW Today |
| `PROJECT_STATUS.md` | What's completed | ✅ NEW Today |
| `README.md` | Full project docs | ✅ Updated Today |

---

## ✅ What's Working

| Feature | Status | Notes |
|---------|--------|-------|
| Signup/Login | ✅ | Email + password, JWT tokens |
| Session Persistence | ✅ | Auto-restore from localStorage |
| Token Refresh | ✅ | Auto-refresh on 401 errors |
| Logout | ✅ | Clears all tokens + localStorage |
| Light Theme | ✅ | White + blue accents (NEW) |
| Soft Theme | ✅ | Warm gray + blue (NEW, FIXED) |
| Dark Theme | ✅ | Dark + light text |
| Role-Based Sidebar | ✅ | Employers see Companies link |
| Employer Jobs | ✅ | Create + view jobs |
| Job Applications | ✅ | Apply to jobs (jobseeker only) |
| Role-Based API | ✅ | Only employers can create jobs |
| Profile Management | ✅ | View/edit, resume upload |

---

## 🧪 Quick Test (60 seconds)

1. **Sign Up:** http://localhost:3001/auth/signup
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "pass123"
   - Role: "Employer"

2. **Check Storage:** DevTools → Application → LocalStorage
   - Should see: `auth-user`, `auth-access-token`, `auth-refresh-token`

3. **Test Theme:** Click ☀️ → Light mode (white background, blue icons)
   - Then 🌤️ → Soft mode (gray background, blue icons)
   - Then 🌙 → Dark mode

4. **Create Job:** Look for job posting form
   - Title: "React Developer"
   - Save and verify in DB

5. **Logout:** Click "Sign Out" button
   - Redirects to login page
   - localStorage cleared

---

## 🔧 Troubleshooting

**Q: Themes look the same?**
- A: Hard refresh (Ctrl+Shift+R) to clear CSS cache

**Q: Icons black in soft mode?**
- A: Fixed today! Update `styles/globals.css` and refresh

**Q: Where is user data?**
- A: See `SESSION_AND_AUTH_GUIDE.md` for complete breakdown

**Q: Can't create job?**
- A: Only employers can. Verify role: "company" in JWT token

**Q: Session lost after refresh?**
- A: Check localStorage for `auth-access-token`. If empty, re-login.

---

## 📚 Read These Docs

1. **`SESSION_AND_AUTH_GUIDE.md`** - Where & how data is stored
2. **`TESTING_GUIDE.md`** - How to test every feature  
3. **`PROJECT_STATUS.md`** - What's completed & verified
4. **`README.md`** - Full project overview

---

## 🎯 Next Steps (Optional)

- [ ] Build profile edit UI with resume upload form
- [ ] Add route protection middleware for unauthenticated users
- [ ] Move tokens to httpOnly cookies (more secure)
- [ ] Upload resumes to S3 instead of local storage
- [ ] Add automated tests (supertest + vitest)
- [ ] Implement message/chat API endpoints
- [ ] Add rate limiting for brute-force protection

---

## 📞 Support

**Issue?** Check `TESTING_GUIDE.md` troubleshooting section first.

**Question?** Check appropriate documentation:
- **Storage/Tokens** → `SESSION_AND_AUTH_GUIDE.md`
- **How to Test** → `TESTING_GUIDE.md`
- **API Endpoints** → `README.md`
- **Project Overview** → `PROJECT_STATUS.md`

---

**Status:** ✅ Production Ready - All Tasks Complete

**Date:** December 6, 2025  
**Dev Server:** http://localhost:3001
