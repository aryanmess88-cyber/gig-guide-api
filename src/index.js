const express = require('express');
const { port, jwtSecret } = require('./config');
const connectDb = require('./db');
const userRoutes = require('./routes/userRoutes');
const gigRoutes = require('./routes/gigRoutes');

if (!jwtSecret) {
  console.error('JWT_SECRET is missing, add it to the .env file');
  process.exit(1);
}

const app = express();
app.use(express.json());

app.use('/music-api/users', userRoutes);
app.use('/music-api', gigRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// broken JSON in a request body
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

connectDb()
  .then(() => app.listen(port, () => console.log(`Gig Guide API on http://localhost:${port}/music-api`)))
  .catch((err) => {
    console.error('Could not connect to MongoDB', err.message);
    process.exit(1);
  });
