# Flipkart Clone

E-commerce clone built with React, Redux, Node.js, Express, and MySQL. Features product listing, cart, order history, authentication, and Razorpay payment integration.

## Setup

### Prerequisites
- Node.js (18+)
- MySQL database (Aiven or any MySQL-compatible database)
- Razorpay API keys

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in `backend/` directory:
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

4. Start the backend server:
```bash
npm start
```

The database tables will be created automatically on first run, and default products will be seeded if the products table is empty.

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend:
```bash
npm start
```

The app will run at http://localhost:3000
