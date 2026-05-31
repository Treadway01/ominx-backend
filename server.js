const express = require('express');
const cors = require('cors');
require('dotenv').config();
const searchRoute = require('./routes/search');
const { connectDB } = require('./db/mongodb');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/search', searchRoute);

app.get('/', (req, res) => {
  res.json({ message: 'Ominx Backend Running' });
});

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Ominx backend running on port ${PORT}`);
  });
};

start();