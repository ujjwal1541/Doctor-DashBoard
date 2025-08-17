const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const auth = require('../middleware/auth');

// @route   GET api/doctors/profile
// @desc    Get doctor profile
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.doctor.id).select('-password');
    res.json(doctor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/doctors/profile
// @desc    Update doctor profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, specialization, phone, address, experience } = req.body;
    
    const doctor = await Doctor.findById(req.doctor.id);
    if (!doctor) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }

    // Update fields
    if (name) doctor.name = name;
    if (specialization) doctor.specialization = specialization;
    if (phone) doctor.phone = phone;
    if (address) doctor.address = address;
    if (experience !== undefined) doctor.experience = experience;

    await doctor.save();
    
    res.json(doctor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
