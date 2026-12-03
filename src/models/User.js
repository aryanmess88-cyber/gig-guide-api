const mongoose = require('mongoose');

// _id is added by MongoDB, the password field only ever holds a bcrypt hash
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true }
});

// emails are kept as typed but SamuelSmith@test.com and samuelsmith@test.com count as the same user
userSchema.index({ email: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });

module.exports = mongoose.model('User', userSchema);
