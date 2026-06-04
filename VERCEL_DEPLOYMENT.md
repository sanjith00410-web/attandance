# Vercel Deployment Guide for Attendance Tracker with Google Login

## Prerequisites
- Vercel account (https://vercel.com)
- Git repository pushed to GitHub
- Firebase Project setup complete

## Step 1: Prepare Your Local Environment

### Build the project locally first
```bash
npm install
npm run build
```

Verify the build completes without errors. The `build` folder should be created.

## Step 2: Configure Firebase for Your Deployment Domain

1. **Get your Vercel deployment URL:**
   - If you already have a Vercel project, go to https://vercel.com/dashboard
   - Your domain will be something like: `your-project-name.vercel.app`

2. **Add Authorized JavaScript Origins in Firebase Console:**
   - Go to https://console.firebase.google.com
   - Select your project: `korvil-e7e45`
   - Navigate to: Authentication → Settings → Authorized domains
   - Add both:
     - `your-project-name.vercel.app` (after deployment)
     - `localhost:3000` (for local development)
   - Or add a wildcard: `*.vercel.app` for all Vercel deployments

3. **Verify OAuth Consent Screen:**
   - Go to APIs & Services → OAuth consent screen
   - Make sure your app is configured for production
   - Add your Vercel domain to authorized JavaScript origins there too

## Step 3: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI if not already installed
npm install -g vercel

# Login to Vercel
vercel login

# Deploy the project
vercel --prod
```

### Option B: Connect GitHub Repository

1. Go to https://vercel.com/import
2. Select "GitHub" and authorize
3. Choose your repository
4. Click "Import"

## Step 4: Set Environment Variables in Vercel

After connecting your project to Vercel:

1. Go to your Vercel project dashboard
2. Click on "Settings"
3. Go to "Environment Variables"
4. Add the following environment variables (same as your `.env` file):

```
REACT_APP_FIREBASE_API_KEY=AIzaSyCw72mn9oemDG5GsoQrQLWiT-58p3RUChE
REACT_APP_FIREBASE_AUTH_DOMAIN=korvil-e7e45.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=korvil-e7e45
REACT_APP_FIREBASE_STORAGE_BUCKET=korvil-e7e45
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=39751014996
REACT_APP_FIREBASE_APP_ID=1:39751014996:web:5f53925eff9cfdb711abc1
REACT_APP_FIREBASE_MEASUREMENT_ID=G-H9WCB34Q04
```

5. Make sure to apply these to all environments (Production, Preview, Development)

## Step 5: Trigger a New Deployment

After setting environment variables:

1. Go to "Deployments" tab
2. Click the three dots on the latest failed/incomplete deployment
3. Click "Redeploy"

Or simply push a new commit to trigger automatic deployment:
```bash
git add .
git commit -m "Configure Vercel deployment"
git push origin main
```

## Step 6: Test Google Login

1. Wait for the deployment to complete (you'll see a green checkmark)
2. Click on the deployment URL
3. Try to sign in with Google
4. Check browser console for any errors (F12 → Console tab)

## Troubleshooting

### "Failed to sign in" Error

**Issue:** Google popup doesn't work or shows error
**Solution:**
- Check browser console for CORS errors
- Ensure your domain is added to Firebase Authorized JavaScript Origins
- Make sure environment variables are correctly set

### "Popup blocked" Error

**Issue:** Browser is blocking the Google popup
**Solution:**
- This is a browser security feature
- User needs to allow popups for your domain
- Or use redirect method instead of popup (modify `Login.jsx`)

### Blank Page on Load

**Issue:** Page doesn't load any content
**Solution:**
- Check Network tab in browser console
- Verify build was successful
- Check if there are any bundle errors

### "Mixed Content" Error

**Issue:** Loading HTTP resources on HTTPS site
**Solution:**
- Ensure all external resources use HTTPS
- Update Firebase SDK URLs if needed

## Vercel Project Setup Checklist

- ✅ Created `vercel.json` configuration file
- ✅ Environment variables set in Vercel dashboard
- ✅ Firebase Authorized JavaScript Origins configured
- ✅ `build` folder is gitignored (not committed)
- ✅ All dependencies in `package.json`
- ✅ Build command works locally (`npm run build`)

## Important Notes

⚠️ **DO NOT commit `.env` file** - Use Vercel environment variables instead

⚠️ **Ensure `.gitignore` includes:**
```
node_modules/
build/
.env
.firebase/
.firebaserc
.DS_Store
.npm
```

⚠️ **Never expose Firebase API keys in client-side code for production** - They are okay to expose for Firebase SDK as it's frontend only, but follow Firebase security rules carefully.

## Next Steps After Successful Deployment

1. Share your domain with team members
2. Test all authentication flows
3. Monitor for errors in Firebase Console
4. Set up custom domain (optional)
5. Enable auto-deployments for production branch

## Support

For additional help:
- Vercel Documentation: https://vercel.com/docs
- Firebase Documentation: https://firebase.google.com/docs
- React Documentation: https://react.dev
