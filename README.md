# Flipkart Clone — React, Node.js, Express, MySQL (Aiven)

E-commerce clone with React + Redux on the frontend and an Express backend using MySQL (hosted on Aiven). Razorpay is integrated for payments.

## Table of Contents
- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Environment Variables](#environment-variables)
- [Running](#running)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)

## About
Flipkart-like storefront with product listing, detail pages, cart, order history, authentication, and Razorpay checkout. Data is stored in MySQL (Aiven). Default products auto-insert on first backend startup if the table is empty.

## Features
- JWT-based auth (signup/login)
- Product listing & search
- Cart and order history
- Razorpay payments (cart and single product flows)
- Default product seed on backend start

## Tech Stack
- Frontend: React, Redux, React Router, Material-UI
- Backend: Node.js, Express, mysql2
- Database: MySQL (Aiven)
- Auth/Security: JWT, bcrypt
- Payments: Razorpay

## Prerequisites
- Node.js (18+ recommended)
- npm
- Aiven MySQL instance (or any MySQL-compatible DB)
- Razorpay API keys (test or live)

## Setup

### Backend
1) Install dependencies
```bash
cd backend
npm install
```
2) Create `.env` in `backend/` (see [Environment Variables](#environment-variables)).
3) Start backend
```bash
npm start
```
- On first run, tables are created automatically and default products are inserted if the table is empty.

### Frontend
1) Install dependencies
```bash
cd frontend
npm install
```
2) Start frontend
```bash
npm start
```
- App runs at http://localhost:3000 (adjust if you changed ports).

## Environment Variables
Create `backend/.env` with:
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

> Payments require real Razorpay keys (test or live). If placeholders are used, payment routes will return configuration errors.

## Running
1) Start backend first (`npm start` in `backend`).
2) Start frontend (`npm start` in `frontend`).
3) Visit http://localhost:3000.

## Notes
- Database tables are auto-created at backend startup. Default products are seeded once when the products table is empty.
- If you see "Payment error" or Razorpay auth failures, verify `RAZOR_PAY_API_KEY` and `RAZOR_PAY_API_SECRET` in `.env`.
- Products not loading? Ensure backend is running and reachable at `http://localhost:8000`.

## Deployment

### GitHub Setup
1. Initialize git repository (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub and push:
   ```bash
   git remote add origin https://github.com/yourusername/flipkart-clone.git
   git branch -M main
   git push -u origin main
   ```

### Frontend Deployment (Vercel)

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set **Root Directory** to `frontend`
   - Add environment variable:
     - `REACT_APP_API_URL` = Your backend API URL (e.g., `https://your-backend.vercel.app` or your backend server URL)

3. **Build Settings**:
   - Framework Preset: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Environment Variables**:
   - In Vercel dashboard → Settings → Environment Variables
   - Add `REACT_APP_API_URL` with your backend URL

### Backend Deployment Options

#### Option 1: Deploy to Vercel (Serverless Functions)
Create `api/index.js` in your backend folder and configure Vercel for serverless functions.

#### Option 2: Deploy to Railway/Render/Heroku
1. **Railway**:
   - Connect your GitHub repo
   - Set root directory to `backend`
   - Add environment variables from `.env.example`
   - Railway will auto-deploy on push

2. **Render**:
   - Create a new Web Service
   - Connect GitHub repo
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables

3. **Heroku**:
   ```bash
   heroku create your-app-name
   heroku config:set DB_HOST=your-host DB_PORT=your-port ...
   git push heroku main
   ```

### Environment Variables for Production

**Frontend (.env or Vercel Environment Variables)**:
```
REACT_APP_API_URL=https://your-backend-url.com
```

**Backend (Railway/Render/Heroku Environment Variables)**:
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

### Important Notes for Deployment
- ✅ Update CORS settings in backend if deploying frontend to a different domain
- ✅ Use production Razorpay keys (not test keys) for live payments
- ✅ Ensure your Aiven MySQL database allows connections from your hosting provider's IPs
- ✅ Backend must be accessible via HTTPS for production
- ✅ Update `REACT_APP_API_URL` in frontend to point to your deployed backend

## Contributing
PRs are welcome:
1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-change`)
3. Commit changes (`git commit -m "Add feature"`)
4. Push (`git push origin feature/my-change`)
5. Open a PR

## License
MIT License. See `LICENSE` for details.





