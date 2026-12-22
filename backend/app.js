const express = require('express');
const cors = require('cors');
const petsRouter = require('./routes/pets');

const app = express();

// Only our website may call this API from a browser.
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json()); // turns a JSON request body into req.body

app.get('/', (req, res) => res.json({ message: 'Pet Shelter API is running' }));
app.use('/api/pets', petsRouter);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Errors end up here, for example a body that is not valid JSON.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Body must be valid JSON' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

module.exports = app;
