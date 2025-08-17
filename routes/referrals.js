const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const auth = require('../middleware/auth');

// @route   GET api/referrals
// @desc    Get all referrals for a doctor
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const referrals = await Referral.find({ doctor: req.doctor.id })
      .populate('product')
      .sort({ referralDate: -1 });
    res.json(referrals);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/referrals/:id
// @desc    Get referral by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const referral = await Referral.findById(req.params.id)
      .populate('product');
    
    if (!referral) {
      return res.status(404).json({ msg: 'Referral not found' });
    }

    // Check if referral belongs to the doctor
    if (referral.doctor.toString() !== req.doctor.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    res.json(referral);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/referrals/:id
// @desc    Update referral
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { clicks, orders, revenue } = req.body;
    
    const referral = await Referral.findById(req.params.id);
    if (!referral) {
      return res.status(404).json({ msg: 'Referral not found' });
    }

    // Check if referral belongs to the doctor
    if (referral.doctor.toString() !== req.doctor.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Update fields
    if (clicks !== undefined) referral.clicks = clicks;
    if (orders !== undefined) referral.orders = orders;
    if (revenue !== undefined) referral.revenue = revenue;

    await referral.save();
    res.json(referral);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
