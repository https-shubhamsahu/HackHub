# 🚀 Production Setup Guide (100% Google, FREE!)

## ✨ What You're Using

### **FREE Firebase Products:**
- ✅ **Authentication** - Google Sign-In (50K users/month free)
- ✅ **Firestore** - Database (1GB storage, 50K reads/day free)
- ✅ **Hosting** - Static hosting (10GB storage, 360MB/day free)
- ✅ **Cloud Storage** - Profile pictures (5GB free)

### **Your Gemini Subscription:**
- ✅ **Gemini 2.5 Pro API** - AI teammate matching (your subscription!)

### **Cost: $0/month** (on free tiers + your existing Gemini subscription)

---

## 🔑 Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click **"Get API Key"** or **"Create API Key"**
3. Copy your API key (starts with `AIza...`)

---

## 🔧 Step 2: Add API Key to Your Project

### **Option A: Local Development**

Create `.env.local` in your project root:

```bash
# Gemini AI API Key (your subscription)
GEMINI_API_KEY=AIzaSy...your_actual_key_here

# Firebase Config (already set in code)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAYeduDqDzqcisFNwPOizjuWCpQXb0ORCc
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=studio-8375658335-9ef24.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=studio-8375658335-9ef24
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=studio-8375658335-9ef24.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=838362682937
NEXT_PUBLIC_FIREBASE_APP_ID=1:838362682937:web:3b347f63f64a93e7bc9fe8
```

### **Option B: Production (Vercel/Netlify)**

Add environment variables in your hosting dashboard:
- `GEMINI_API_KEY` = your API key

---

## 🏗️ Step 3: Build for Production

```bash
# Install dependencies
npm install

# Build the app
npm run build

# Test production build locally
npm run start
```

---

## 🌐 Step 4: Deploy to Firebase Hosting (FREE!)

### **4.1 Install Firebase CLI**

```bash
npm install -g firebase-tools
```

### **4.2 Login to Firebase**

```bash
firebase login
```

### **4.3 Initialize Firebase Hosting**

```bash
firebase init hosting
```

Choose:
- **Project**: Select your existing project (`studio-8375658335-9ef24`)
- **Public directory**: `out` (we'll configure Next.js for static export)
- **Single-page app**: Yes
- **Automatic builds**: No

### **4.4 Configure Next.js for Static Export**

Update `next.config.ts`:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',  // Enable static export
  images: {
    unoptimized: true,  // Required for static export
  },
};

export default nextConfig;
```

### **4.5 Update package.json**

Add export script:

```json
{
  "scripts": {
    "dev": "next dev --turbopack -p 9003",
    "build": "next build",
    "export": "next build && next export",
    "start": "next start",
    "deploy": "npm run build && firebase deploy"
  }
}
```

### **4.6 Deploy!**

```bash
npm run build
firebase deploy --only hosting
```

Your app will be live at: `https://studio-8375658335-9ef24.web.app`

---

## 🎯 Alternative: Deploy to Vercel (Easier!)

### **Why Vercel?**
- ✅ FREE for hobby projects
- ✅ Automatic deployments from GitHub
- ✅ Built-in Next.js optimization
- ✅ Easy environment variable management

### **Steps:**

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/hackhub.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repo
   - Add environment variable: `GEMINI_API_KEY`
   - Click "Deploy"

3. **Done!** Your app is live at `https://your-app.vercel.app`

---

## 🔐 Step 5: Configure Firebase for Production

### **5.1 Add Production Domain to Firebase**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. **Authentication** → **Settings** → **Authorized domains**
3. Add your production domain:
   - For Firebase Hosting: `studio-8375658335-9ef24.web.app`
   - For Vercel: `your-app.vercel.app`

### **5.2 Update Firestore Security Rules**

Your rules are already set in `firestore.rules`. Deploy them:

```bash
firebase deploy --only firestore:rules
```

---

## 📊 Monitor Usage (Stay in Free Tier)

### **Firebase Console:**
- Check usage: [console.firebase.google.com](https://console.firebase.google.com/)
- Navigate to **Usage and billing**

### **Free Tier Limits:**
- **Firestore**: 50K reads/day, 20K writes/day
- **Authentication**: 50K users/month
- **Hosting**: 10GB storage, 360MB/day transfer
- **Storage**: 5GB, 50K operations/day

### **Gemini API:**
- Check usage: [aistudio.google.com](https://aistudio.google.com/)
- Your subscription limits apply

---

## 🎨 Optional: Add Firebase Storage for Profile Pictures

### **Enable Storage:**

1. Firebase Console → **Storage** → **Get Started**
2. Choose production mode
3. Select region (same as Firestore)

### **Update Code:**

```typescript
// src/lib/firebase-storage.ts
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export async function uploadProfilePicture(file: File, userId: string) {
  const storage = getStorage();
  const storageRef = ref(storage, `profiles/${userId}/avatar.jpg`);
  
  await uploadBytes(storageRef, file);
  const url = await getDownloadURL(storageRef);
  
  return url;
}
```

### **Storage Rules:**

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /profiles/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## ✅ Production Checklist

- [ ] Gemini API key added to environment variables
- [ ] Google Sign-In enabled in Firebase Console
- [ ] Production domain added to Firebase authorized domains
- [ ] Firestore security rules deployed
- [ ] App built successfully (`npm run build`)
- [ ] Deployed to hosting platform
- [ ] Tested login on production URL
- [ ] Tested AI teammate finder
- [ ] Monitored Firebase usage

---

## 🐛 Troubleshooting

### **"Gemini API Error"**
- Check API key is correct in `.env.local` or hosting dashboard
- Verify API key has Gemini API enabled
- Check quota limits in Google AI Studio

### **"Authentication Failed"**
- Add production domain to Firebase authorized domains
- Check Firebase config is correct
- Verify Google Sign-In is enabled

### **"Firestore Permission Denied"**
- Deploy security rules: `firebase deploy --only firestore:rules`
- Check user is authenticated
- Verify rules match your data structure

### **Build Errors**
- Run `npm install` to ensure all dependencies
- Check Node.js version (requires 18+)
- Clear `.next` folder and rebuild

---

## 📈 Scaling Beyond Free Tier

When you outgrow free tier:

### **Upgrade to Blaze Plan (Pay-as-you-go):**
- No upfront cost
- Only pay for what you use
- Estimated: $10-20/month for small app

### **What Changes:**
- ✅ Unlimited Firestore operations
- ✅ More hosting bandwidth
- ✅ Cloud Functions available
- ✅ More storage

---

## 🎉 You're Production Ready!

Your app now uses:
- ✅ **100% Google products**
- ✅ **FREE Firebase tier**
- ✅ **Your Gemini subscription**
- ✅ **No external dependencies**

**Total Monthly Cost: $0** 🎊

---

## 📚 Next Steps

1. **Deploy to production** (Vercel or Firebase Hosting)
2. **Share with users** and get feedback
3. **Monitor usage** in Firebase Console
4. **Add features** as needed
5. **Scale up** when you're ready

---

## 🆘 Need Help?

- Firebase Docs: [firebase.google.com/docs](https://firebase.google.com/docs)
- Gemini API Docs: [ai.google.dev](https://ai.google.dev)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)

Happy deploying! 🚀
