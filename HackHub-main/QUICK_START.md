# 🚀 Quick Start Guide - HackHub

## ⚡ Get Running in 3 Steps

### 1️⃣ Enable Google Sign-In in Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `studio-8375658335-9ef24`
3. Navigate to: **Authentication** → **Sign-in method**
4. Click **Google** → Toggle **Enable** → **Save**

### 2️⃣ Start the App

```bash
npm install
npm run dev
```

### 3️⃣ Test Login

1. Open: http://localhost:9003/login
2. Click "Sign in with Google"
3. Select your Google account
4. Done! ✨

---

## 🎯 What to Do After Login

1. **Create Profile** → `/profile` (required)
2. **Browse Competitions** → `/competitions`
3. **Find Teammates** → `/teammates` (AI-powered!)
4. **Chat** → `/chat`

---

## ⚠️ Common Issues

### "Sign in failed"
→ Make sure Google provider is enabled in Firebase Console

### Popup blocked
→ App automatically uses redirect instead (no action needed)

### Still not working?
→ Check the detailed guide: `AUTHENTICATION_SETUP.md`

---

## 📁 Project Structure

```
src/
├── app/              # Next.js pages
│   ├── login/        # Authentication
│   ├── profile/      # User profiles
│   ├── competitions/ # Hackathon listings
│   ├── teammates/    # AI teammate finder
│   └── chat/         # Messaging
├── components/       # Reusable UI components
├── firebase/         # Firebase setup & hooks
├── ai/              # Genkit AI flows
└── lib/             # Utilities & types
```

---

## 🔑 Key Features

- ✅ **Google Authentication** (popup + redirect fallback)
- ✅ **User Profiles** with skills & interests
- ✅ **AI Teammate Matching** (Gemini 2.5 Flash)
- ✅ **Real-time Chat** (Firestore)
- ✅ **Competition Discovery**
- ✅ **Events & Workshops**
- ✅ **Community Feed** with voting

---

## 🛠️ Development Commands

```bash
npm run dev          # Start dev server (port 9003)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # Check TypeScript types
```

---

## 📚 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **Backend**: Firebase (Auth + Firestore)
- **AI**: Google Genkit (Gemini 2.5 Flash)
- **Icons**: Lucide React

---

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/):
- Buttons, Cards, Dialogs
- Forms with validation
- Toast notifications
- Avatars, Badges, etc.

All components in: `src/components/ui/`

---

## 🔐 Environment Variables (Optional)

Create `.env.local` for custom Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Current config works without this (hardcoded fallbacks).

---

## 📞 Need Help?

1. Check `AUTHENTICATION_SETUP.md` for detailed troubleshooting
2. Check browser console for errors
3. Verify Firebase Console settings
4. Make sure all dependencies are installed: `npm install`

---

Happy coding! 🎉
