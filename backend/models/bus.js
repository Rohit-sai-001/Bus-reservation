const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  from: {
    type: String,
    required: true,
  },

  to: {
    type: String,
    required: true,
  },

  departureTime: String,

  price: Number,

  seatsAvailable: Number,

  bookedSeats: {
    type: [Number],
    default: [],
  },
});

module.exports = mongoose.model("Bus", busSchema);