const mongoose = require('mongoose');

// each concert points at one venue and one or more performers
const concertSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    venue: { type: mongoose.Schema.Types.ObjectId, ref: 'Venue', required: true },
    performers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Performer' }],
    startsAt: { type: Date, required: true },
    ticketPrice: { type: Number, min: 0 },
    status: {
      type: String,
      enum: ['on sale', 'sold out', 'postponed', 'cancelled'],
      default: 'on sale'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Concert', concertSchema);
