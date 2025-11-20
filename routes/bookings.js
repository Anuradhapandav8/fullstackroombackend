const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');

const router = express.Router();

// Create booking
router.post('/', async (req, res) => {
  try {
    const { user, room: roomId, fromDate, toDate, amount } = req.body;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    if (!room.available) return res.status(400).json({ message: 'Room not available' });
    const booking = new Booking({ user, room: roomId, fromDate, toDate, amount });
    await booking.save();
    // Optionally mark room unavailable
    room.available = false;
    await room.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get booking by id
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('room user');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
