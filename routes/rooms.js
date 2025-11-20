const express = require('express');
const Room = require('../models/Room');

const router = express.Router();

// Create a room (admin-like endpoint)
router.post('/', async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get rooms, optional filter by area
router.get('/', async (req, res) => {
  try {
    const { area } = req.query;
    const filter = {};
    if (area) filter.area = new RegExp(area, 'i');
    const rooms = await Room.find(filter).limit(50);
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single room
router.get('/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
