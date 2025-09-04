const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    default: 0
  },
  currentLocation: {
    type: String,
    default: ''
  },
  hints: [
    {
      type: String
    }
  ]
});

module.exports = mongoose.model('Player', PlayerSchema);