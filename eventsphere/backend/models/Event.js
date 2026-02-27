const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  totalSeats: { type: Number, required: true, min: 1 },
  registeredCount: { type: Number, default: 0 },
  category: {
    type: String,
    enum: ['academic', 'cultural', 'sports', 'technical', 'other'],
    default: 'other'
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
