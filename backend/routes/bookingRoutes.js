const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);

    const savedBooking = await booking.save();

    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("busId");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.post("/:id/book", async (req, res) => {
  try {
    const { seatNumber } = req.body;

    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    if (bus.bookedSeats.includes(seatNumber)) {
      return res.status(400).json({
        message: "Seat already booked",
      });
    }

    bus.bookedSeats.push(seatNumber);

    await bus.save();

    res.json({
      message: "Seat booked successfully",
      bus,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;