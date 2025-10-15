const express = require('express');
require('dotenv').config();
const cors = require('cors');
const connectDb = require('./config/db');

const authRouter = require('./routes/authRoutes.js');

const PORT = process.env.PORT;

// db connection
connectDb();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRouter);

app.listen(PORT, (req, res) =>
  console.log(`Server running on http://localhost:${PORT}`)
);
