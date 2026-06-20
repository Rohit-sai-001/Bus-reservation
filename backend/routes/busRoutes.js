const express = require("express");
const router = express.Router();

const Bus = require("../models/Bus");


// GET ALL BUSES
router.get("/", async (req, res) => {
  try {
    const { from, to } = req.query;

    let filter = {};

    if (from) {
      filter.from = from;
    }

    if (to) {
      filter.to = to;
    }

    const buses = await Bus.find(filter);

    res.json(buses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ADD NEW BUS
router.post("/", async (req, res) => {
  try {
    const bus = new Bus(req.body);

    const savedBus = await bus.save();

    res.status(201).json(savedBus);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});


// UPDATE BUS
router.put("/:id", async (req, res) => {
  try {
    const updatedBus = await Bus.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedBus);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});


// DELETE BUS
router.delete("/:id", async (req, res) => {
  try {
    await Bus.findByIdAndDelete(req.params.id);

    res.json({
      message: "Bus deleted successfully",
    });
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
router.post("/:id/cancel", async (req, res) => {

  try {

    const { seatNumber } = req.body;

    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    bus.bookedSeats = bus.bookedSeats.filter(
      (seat) => seat !== seatNumber
    );

    await bus.save();

    res.json({
      message: "Booking cancelled successfully",
      bus,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});
module.exports = router;