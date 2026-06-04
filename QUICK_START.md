# ⚡ QUICK START: Deploy to Vercel in 5 Minutes

## What You Need
- GitHub account with this repository pushed
- Vercel account (free tier works: https://vercel.com/signup)
- Firebase console access

## Step 1: Push Code to GitHub (2 min)

```bash
git add .
git commit -m "Setup Vercel deployment configuration"
git push origin main
```

## Step 2: Connect to Vercel (1 min)

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Click "Import Git Repository"
4. Select your GitHub repository
5. Click "Import"

## Step 3: Configure Environment Variables (1 min)

Vercel will show you "Configure Project" screen:

1. Click "Environment Variables"
2. Add these 7 variables (copy from `.env` file):

```
REACT_APP_FIREBASE_API_KEY = AIzaSyCw72mn9oemDG5GsoQrQLWiT-58p3RUChE
REACT_APP_FIREBASE_AUTH_DOMAIN = korvil-e7e45.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID = korvil-e7e45
REACT_APP_FIREBASE_STORAGE_BUCKET = korvil-e7e45
REACT_APP_FIREBASE_MESSAGING_SENDER_ID = 39751014996
REACT_APP_FIREBASE_APP_ID = 1:39751014996:web:5f53925eff9cfdb711abc1
REACT_APP_FIREBASE_MEASUREMENT_ID = G-H9WCB34Q04
```

3. Make sure "Production", "Preview", and "Development" are all selected
4. Click "Deploy"

## Step 4: Update Firebase Security (1 min)

While deployment is running:

1. Go to https://console.firebase.google.com
2. Select project: **korvil-e7e45**
3. Go to: **Authentication** → **Settings** → **Authorized domains**
4. Click **Add domain**
5. Add your Vercel domain (you'll see it after deployment finishes, like `your-app.vercel.app`)
6. Also add `localhost:3000` for local testing

## ✅ Done!

Wait for deployment to finish (green checkmark). Click the domain link and test Google login!

## Troubleshooting

### "Popup blocked" or "Authorization error"
→ Your Vercel domain isn't in Firebase authorized domains yet

### "Blank page" or "Build failed"
→ Check the Vercel deployment logs (red X → View logs)

### "Can't sign in"
→ Check browser console (F12) for error messages, note the error code

## Need More Help?

See **VERCEL_DEPLOYMENT.md** for detailed troubleshooting and advanced setup.

---

**Key Files Created:**
- ✅ `vercel.json` - Vercel configuration
- ✅ `.env.production` - Production environment variables
- ✅ `VERCEL_DEPLOYMENT.md` - Complete deployment guide
