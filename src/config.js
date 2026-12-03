// Settings come from a local .env file (not committed). Node 22 can load it without extra packages.
try {
  process.loadEnvFile();
} catch {
  // no .env file, fall back to the real environment
}

module.exports = {
  port: process.env.PORT || 8080,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gigguide',
  jwtSecret: process.env.JWT_SECRET,
  jwtLifetime: process.env.JWT_LIFETIME || '2h'
};
