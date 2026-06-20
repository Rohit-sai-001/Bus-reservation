const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  passengerName: {
    type: String,
    required: true,
  },

  busId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
  },

  seatNumber: Number,
});

module.exports = mongoose.model("Booking", bookingSchema);