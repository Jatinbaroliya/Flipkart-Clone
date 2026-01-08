const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { Connection } = require('./Database/Connection');
const router = require('./routes/routes');
const defaultData = require('./default');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/', router);

const PORT = process.env.PORT || 8000;

// Initialize database connection before starting server
Connection().then(async () => {
  // Load default products if table is empty
  await defaultData();
  
  app.listen(PORT, () => {
    console.log(`server started listening on PORT ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});


