# 🚀 Deploy to Production in 5 Minutes

## ⚡ Quick Deploy (Vercel - Easiest!)

### **Step 1: Get Gemini API Key (30 seconds)**

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key (starts with `AIza...`)

### **Step 2: Add API Key Locally (30 seconds)**

Create `.env.local` file in project root:

```bash
GEMINI_API_KEY=AIzaSy...paste_your_key_here
```

### **Step 3: Test Locally (1 minute)**

```bash
npm run dev
```

Visit http://localhost:9003 and test:
- ✅ Login with Google
- ✅ Create profile
- ✅ Try AI teammate finder on /teammates

### **Step 4: Deploy to Vercel (3 minutes)**

#### **Option A: Deploy from GitHub**

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Production ready"
git branch -M main
git remote add origin https://github.com/yourusername/hackhub.git
git push -u origin main
```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Add environment variable:
   - Name: `GEMINI_API_KEY`
   - Value: Your API key
5. Click "Deploy"

#### **Option B: Deploy with Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel
```

When prompted:
- Add `GEMINI_API_KEY` environment variable
- Choose production deployment

### **Step 5: Configure Firebase (1 minute)**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. **Authentication** → **Settings** → **Authorized domains**
3. Add your Vercel domain: `your-app.vercel.app`

### **Done! 🎉**

Your app is live at: `https://your-app.vercel.app`

---

## 🔥 Alternative: Firebase Hosting (FREE!)

### **Step 1-3: Same as above**

### **Step 4: Deploy to Firebase**

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Choose:
# - Existing project: studio-8375658335-9ef24
# - Public directory: out
# - Single-page app: Yes

# Build and deploy
npm run build
firebase deploy --only hosting
```

**Note:** Firebase Hosting doesn't support server-side rendering, so AI features will need Cloud Functions (paid tier).

**Recommendation:** Use Vercel for easier deployment with full Next.js support!

---

## 📋 Post-Deployment Checklist

- [ ] App is accessible at production URL
- [ ] Google Sign-In works
- [ ] Can create/edit profile
- [ ] AI teammate finder works
- [ ] Chat functionality works
- [ ] All pages load correctly

---

## 🎯 What's Deployed

### **Frontend (Next.js):**
- ✅ All pages and components
- ✅ Firebase Authentication
- ✅ Firestore database
- ✅ Real-time chat

### **AI (Gemini API):**
- ✅ Teammate matching
- ✅ Using your Gemini subscription
- ✅ No additional cost

### **Cost:**
- **Vercel**: FREE (hobby plan)
- **Firebase**: FREE (spark plan)
- **Gemini**: Your existing subscription
- **Total**: $0/month 🎊

---

## 🐛 Common Issues

### **"Gemini API Error"**
- Check API key is added in Vercel environment variables
- Redeploy after adding the key

### **"Sign in failed"**
- Add your Vercel domain to Firebase authorized domains
- Wait 1-2 minutes for changes to propagate

### **Build fails**
- Make sure all dependencies are in package.json
- Check Node.js version (18+ required)

---

## 📈 Monitor Your App

### **Vercel Dashboard:**
- Analytics: [vercel.com/dashboard](https://vercel.com/dashboard)
- Logs and errors
- Performance metrics

### **Firebase Console:**
- Usage: [console.firebase.google.com](https://console.firebase.google.com/)
- Authentication stats
- Database operations

### **Gemini API:**
- Usage: [aistudio.google.com](https://aistudio.google.com/)
- API calls
- Quota limits

---

## 🎉 You're Live!

Share your app:
- Production URL: `https://your-app.vercel.app`
- Custom domain: Add in Vercel settings

Next steps:
1. Test all features
2. Share with friends
3. Get feedback
4. Iterate and improve!

Happy deploying! 🚀
