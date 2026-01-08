# Deployment Guide

This guide will help you deploy the Flipkart Clone application to GitHub and Vercel.

## Prerequisites
- GitHub account
- Vercel account (free tier works)
- Backend hosting (Railway, Render, or Heroku recommended)

## Step 1: GitHub Setup

### 1.1 Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Flipkart Clone with MySQL"
```

### 1.2 Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Copy the repository URL
3. Add remote and push:
```bash
git remote add origin https://github.com/yourusername/flipkart-clone.git
git branch -M main
git push -u origin main
```

## Step 2: Backend Deployment

### Option A: Railway (Recommended - Easiest)

1. Go to [Railway](https://railway.app)
2. Sign up/login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Set **Root Directory** to `backend`
6. Add environment variables (Settings → Variables):
   ```
   DB_HOST=your-aiven-host
   DB_PORT=your-aiven-port
   DB_USER=your-aiven-username
   DB_PASS=your-aiven-password
   DB_NAME=defaultdb
   ACCESS_SECRET_KEY=your_access_secret_key
   REFRESH_SECRET_KEY=your_refresh_secret_key
   RAZOR_PAY_API_KEY=your_razorpay_key_id
   RAZOR_PAY_API_SECRET=your_razorpay_key_secret
   PORT=8000
   ```
7. Railway will auto-deploy. Copy the deployment URL (e.g., `https://your-app.railway.app`)

### Option B: Render

1. Go to [Render](https://render.com)
2. Sign up/login with GitHub
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: flipkart-clone-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add environment variables in the dashboard
7. Deploy and copy the URL

### Option C: Heroku

```bash
# Install Heroku CLI first
heroku login
heroku create your-app-name
cd backend
heroku config:set DB_HOST=your-host DB_PORT=your-port DB_USER=your-user DB_PASS=your-pass DB_NAME=defaultdb
heroku config:set ACCESS_SECRET_KEY=your-key REFRESH_SECRET_KEY=your-key
heroku config:set RAZOR_PAY_API_KEY=your-key RAZOR_PAY_API_SECRET=your-secret
heroku config:set PORT=8000
git push heroku main
```

## Step 3: Frontend Deployment (Vercel)

### 3.1 Deploy via Vercel Dashboard

1. Go to [Vercel](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `build` (auto-detected)
6. Add environment variable:
   - **Key**: `REACT_APP_API_URL`
   - **Value**: Your backend URL from Step 2 (e.g., `https://your-app.railway.app`)
7. Click "Deploy"
8. Vercel will provide you with a URL (e.g., `https://your-app.vercel.app`)

### 3.2 Update Backend CORS (if needed)

If your frontend and backend are on different domains, update `backend/index.js`:

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-frontend.vercel.app'],
  credentials: true
}));
```

## Step 4: Update Environment Variables

### Frontend (.env or Vercel)
- `REACT_APP_API_URL` = Your backend deployment URL

### Backend (Railway/Render/Heroku)
- All variables from `backend/.env.example`

## Step 5: Verify Deployment

1. **Backend**: Visit `https://your-backend-url.com/fetchProducts` - should return products JSON
2. **Frontend**: Visit your Vercel URL - should load the app
3. **Test Features**:
   - Sign up/Login
   - Browse products
   - Add to cart
   - Place order (if Razorpay keys are configured)

## Troubleshooting

### Backend Issues
- **Database Connection Error**: Check Aiven MySQL allows connections from your hosting provider
- **Port Error**: Ensure `PORT` env variable is set (hosting providers often provide this automatically)
- **CORS Error**: Update CORS settings in `backend/index.js` to include your frontend URL

### Frontend Issues
- **API Calls Failing**: Verify `REACT_APP_API_URL` is set correctly in Vercel
- **Build Fails**: Check build logs in Vercel dashboard
- **Products Not Loading**: Ensure backend is deployed and accessible

### Payment Issues
- **Razorpay Errors**: Verify API keys are correct and not placeholders
- **Payment Gateway Not Configured**: Check backend logs for Razorpay configuration errors

## Continuous Deployment

Both Vercel and Railway/Render support automatic deployments:
- **Vercel**: Auto-deploys on push to main branch
- **Railway/Render**: Auto-deploys on push to main branch

Just push to GitHub and your app will automatically update!

## Custom Domain (Optional)

### Vercel Custom Domain
1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Backend Custom Domain
- Railway/Render: Use their custom domain feature
- Update `REACT_APP_API_URL` in Vercel to use custom domain

## Security Checklist

- ✅ Never commit `.env` files to GitHub
- ✅ Use strong JWT secrets in production
- ✅ Use production Razorpay keys (not test keys)
- ✅ Enable HTTPS (automatic on Vercel/Railway/Render)
- ✅ Keep dependencies updated
- ✅ Review CORS settings for production

## Support

If you encounter issues:
1. Check deployment logs in your hosting provider dashboard
2. Verify all environment variables are set correctly
3. Ensure database is accessible from hosting provider
4. Check browser console for frontend errors
