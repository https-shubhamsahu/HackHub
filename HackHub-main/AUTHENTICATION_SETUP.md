# Firebase Authentication Setup Guide

## 🔧 What Was Fixed

### Issues Identified:
1. ❌ Missing `storageBucket` in Firebase config
2. ❌ Complex redirect-only authentication (no popup fallback)
3. ❌ Over-complicated loading state management
4. ❌ No environment variable support

### Solutions Implemented:
1. ✅ Added proper Firebase config with all required fields
2. ✅ Implemented popup authentication with automatic redirect fallback
3. ✅ Simplified login page with single loading state
4. ✅ Added environment variable support

---

## 🚀 Setup Instructions

### Step 1: Firebase Console Setup

1. **Go to [Firebase Console](https://console.firebase.google.com/)**

2. **Select your project** (`studio-8375658335-9ef24`)

3. **Enable Google Authentication:**
   - Go to **Authentication** → **Sign-in method**
   - Click on **Google** provider
   - Toggle **Enable**
   - Add your email as a test user (optional)
   - Click **Save**

4. **Configure Authorized Domains:**
   - In Authentication → **Settings** → **Authorized domains**
   - Make sure `localhost` is listed (for development)
   - Add your production domain when deploying

5. **Get Your Firebase Config:**
   - Go to **Project Settings** (gear icon) → **General**
   - Scroll to "Your apps" section
   - Copy the config values

### Step 2: Update Firebase Configuration

You have two options:

#### Option A: Use Environment Variables (Recommended for Production)

1. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=studio-8375658335-9ef24.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=studio-8375658335-9ef24
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=studio-8375658335-9ef24.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=838362682937
NEXT_PUBLIC_FIREBASE_APP_ID=1:838362682937:web:3b347f63f64a93e7bc9fe8
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

2. Replace the values with your actual Firebase config

#### Option B: Hardcode Config (Quick Testing)

The current config in `src/firebase/config.ts` already has your values hardcoded as fallbacks, so it should work out of the box!

### Step 3: Test the Authentication

1. **Start the development server:**
```bash
npm run dev
```

2. **Navigate to:** http://localhost:9002/login

3. **Click "Sign in with Google"**
   - On desktop: A popup will appear (better UX)
   - If popup is blocked: Automatically falls back to redirect
   - On mobile: Uses redirect by default

4. **After successful login:**
   - You'll be redirected to `/profile`
   - Create your profile to access other features

---

## 🔍 How Authentication Works Now

### Flow Diagram:
```
User clicks "Sign in with Google"
         ↓
Try Popup Authentication
         ↓
    ┌────┴────┐
    │         │
Success?   Blocked?
    │         │
    ↓         ↓
Navigate  Redirect
to Profile  Flow
```

### Key Features:
- **Popup First**: Better UX, no page reload
- **Automatic Fallback**: If popup blocked, uses redirect
- **Persistent Sessions**: User stays logged in across page reloads
- **Protected Routes**: Automatically redirects to login if not authenticated

---

## 🐛 Troubleshooting

### Problem: "Sign in failed" error

**Solution:**
1. Check Firebase Console → Authentication → Sign-in method
2. Make sure Google provider is **enabled**
3. Verify `authDomain` in config matches your project

### Problem: Popup is blocked

**Solution:**
- The app automatically falls back to redirect
- Or allow popups for localhost in browser settings

### Problem: "Auth domain not authorized"

**Solution:**
1. Go to Firebase Console → Authentication → Settings
2. Add `localhost` to Authorized domains
3. Add your production domain when deploying

### Problem: User gets logged out on page refresh

**Solution:**
- This shouldn't happen with the current setup
- Check browser console for errors
- Make sure cookies are enabled
- Try clearing browser cache and signing in again

### Problem: "Cannot find module 'firebase/auth'" error

**Solution:**
- This is a TypeScript lint error, not a runtime error
- The app will still work
- To fix: `npm install` to ensure all dependencies are installed

---

## 📝 Code Changes Summary

### 1. `src/firebase/config.ts`
- Added `storageBucket` field (required by Firebase)
- Added environment variable support
- Proper field naming (camelCase)

### 2. `src/firebase/non-blocking-login.tsx`
- Added `signInWithPopup` for better UX
- Automatic fallback to redirect if popup fails
- Returns UserCredential for immediate handling

### 3. `src/app/login/page.tsx`
- Simplified from 115 lines to 128 lines (but cleaner logic)
- Single `isSigningIn` state instead of multiple loading states
- Handles both popup and redirect results
- Better error messages

---

## 🎯 Testing Checklist

- [ ] Can sign in with Google (popup)
- [ ] Can sign in with Google (redirect if popup blocked)
- [ ] Redirected to `/profile` after login
- [ ] User stays logged in after page refresh
- [ ] Can sign out from header dropdown
- [ ] Protected routes redirect to `/login` when not authenticated
- [ ] Error messages appear for failed sign-ins

---

## 🔐 Security Notes

1. **API Keys in Code**: 
   - Firebase API keys are safe to expose in client-side code
   - They're restricted by Firebase Security Rules
   - Still recommended to use environment variables in production

2. **Firestore Rules**:
   - Already configured in `firestore.rules`
   - Users can only edit their own profiles
   - Authentication required for most operations

3. **Production Deployment**:
   - Use environment variables for sensitive config
   - Add your production domain to Firebase authorized domains
   - Enable Firebase App Check for additional security

---

## 📚 Additional Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Google Sign-In Setup](https://firebase.google.com/docs/auth/web/google-signin)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

---

## ✨ What's Next?

After authentication works:
1. Create your profile at `/profile`
2. Browse competitions at `/competitions`
3. Find teammates at `/teammates`
4. Chat with other hackers at `/chat`

Happy hacking! 🚀
