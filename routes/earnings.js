const express = require('express');
const router = express.Router();
const Earning = require('../models/Earning');
const Referral = require('../models/Referral');
const auth = require('../middleware/auth');

// @route   GET api/earnings
// @desc    Get all earnings for a doctor
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const earnings = await Earning.find({ doctor: req.doctor.id })
      .populate('referral')
      .populate('product')
      .sort({ createdAt: -1 });
    res.json(earnings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/earnings/summary
// @desc    Get earnings summary for a doctor
// @access  Private
router.get('/summary', auth, async (req, res) => {
  try {
    const earnings = await Earning.find({ doctor: req.doctor.id });
    
    const totalEarnings = earnings.reduce((sum, earning) => sum + earning.amount, 0);
    const pendingEarnings = earnings
      .filter(earning => earning.status === 'Pending')
      .reduce((sum, earning) => sum + earning.amount, 0);
    const paidEarnings = earnings
      .filter(earning => earning.status === 'Paid')
      .reduce((sum, earning) => sum + earning.amount, 0);

    res.json({
      totalEarnings,
      pendingEarnings,
      paidEarnings,
      totalTransactions: earnings.length
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/earnings
// @desc    Create a new earning record
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { referralId, amount, commission, status } = req.body;
    
    const referral = await Referral.findById(referralId);
    if (!referral) {
      return res.status(404).json({ msg: 'Referral not found' });
    }

    // Check if referral belongs to the doctor
    if (referral.doctor.toString() !== req.doctor.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const earning = new Earning({
      doctor: req.doctor.id,
      referral: referralId,
      product: referral.product,
      amount,
      commission,
      status
    });

    await earning.save();
    res.json(earning);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
