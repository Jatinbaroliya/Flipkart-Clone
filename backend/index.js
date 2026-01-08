const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const Connection = require('./Database/Connection');
const router = require('./routes/routes');

dotenv.config();



const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/', router);



const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`server started listening on PORT ${PORT}`);
});

Connection();
// defaultData();


