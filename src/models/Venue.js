const mongoose = require('mongoose');

const venueSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    capacity: { type: Number, min: 1 },
    accessible: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Venue', venueSchema);
