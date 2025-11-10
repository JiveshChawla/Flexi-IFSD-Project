const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const { protect } = require('../middleware/authMiddleware');

// Get all donations
router.get('/', protect, async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new donation
router.post('/', protect, async (req, res) => {
  try {
    const { amount, purpose } = req.body;
    const donation = await Donation.create({
      donor: req.user._id,
      amount,
      purpose
    });
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;