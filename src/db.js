const mongoose = require('mongoose');
const { mongoUri } = require('./config');

async function connectDb() {
  await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

module.exports = connectDb;
