const mongoose = require('mongoose');

const performerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    genre: { type: String, required: true },
    hometown: String,
    members: { type: Number, min: 1, default: 1 },
    spotifyUrl: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('Performer', performerSchema);
