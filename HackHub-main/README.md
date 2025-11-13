# HackHub - Hackathon Networking Platform

A Next.js web application for connecting hackathon participants, finding teammates, and discovering competitions.

## 🚀 Quick Start

1. **Get Gemini API Key**: [aistudio.google.com/apikey](https://aistudio.google.com/app/apikey)
2. **Add to `.env.local`**: `GEMINI_API_KEY=your_key_here`
3. **Enable Google Sign-In** in [Firebase Console](https://console.firebase.google.com/)
4. Run: `npm install && npm run dev`
5. Visit: http://localhost:9003/login

📖 **Deploy to Production**: See [DEPLOY_NOW.md](./DEPLOY_NOW.md) (5 minutes!)  
📖 **Detailed Setup**: See [PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md)

## ✨ Features

- 🔐 Google Authentication (popup + redirect)
- 👤 User Profiles with skills & interests
- 🤖 AI-Powered Teammate Matching (Gemini 2.5)
- 💬 Real-time Chat
- 🏆 Competition Discovery
- 📅 Events & Workshops
- 📱 Responsive Design

## 🛠️ Tech Stack (100% Google!)

- Next.js 15 + TypeScript
- Firebase (Auth + Firestore)
- TailwindCSS + shadcn/ui
- **Gemini 2.5 Pro API** (your subscription!)
- Lucide Icons

**Cost: $0/month** (free tiers + your Gemini subscription)

## 📁 Project Structure

```
src/
├── app/              # Next.js pages & routes
├── components/       # Reusable UI components
├── firebase/         # Firebase configuration & hooks
├── lib/             # Utilities & Gemini AI
└── hooks/           # Custom React hooks
```

## 🔧 Development

```bash
npm run dev          # Start dev server (port 9003)
npm run build        # Build for production
npm run typecheck    # Check TypeScript
```

## 📚 Documentation

- **[DEPLOY_NOW.md](./DEPLOY_NOW.md)** - Deploy to production in 5 minutes! 🚀
- **[PRODUCTION_SETUP.md](./PRODUCTION_SETUP.md)** - Complete production guide
- [QUICK_START.md](./QUICK_START.md) - Get running locally
- [AUTHENTICATION_SETUP.md](./AUTHENTICATION_SETUP.md) - Firebase auth troubleshooting

## 🎯 After Login

1. Create your profile at `/profile`
2. Browse competitions at `/competitions`
3. Find teammates at `/teammates` (AI-powered!)
4. Chat with hackers at `/chat`

---

Built with ❤️ for the hackathon community
