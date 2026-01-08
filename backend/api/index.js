const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { Connection } = require('../Database/Connection');
const router = require('../routes/routes');
const defaultData = require('../default');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database connection with timeout
let dbReady = false;
const initDB = async () => {
  try {
    await Promise.race([
      Connection(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('DB connection timeout')), 5000)
      )
    ]);
    await defaultData();
    dbReady = true;
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error.message);
    // Continue anyway - routes will handle errors
  }
};

// Start initialization immediately but don't block export
initDB();

app.use('/', router);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', dbReady });
});

// Export for Vercel serverless
module.exports = app;
