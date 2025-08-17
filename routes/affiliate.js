const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const Product = require('../models/Product');
const Earning = require('../models/Earning');
const Doctor = require('../models/Doctor');
const auth = require('../middleware/auth');

// @route   GET api/affiliate/dashboard
// @desc    Get affiliate dashboard statistics
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
  try {
    const doctorId = req.doctor.id;
    const timeFilter = req.query.timeFilter || 'month'; // today, week, month, custom

    let startDate = new Date();
    let endDate = new Date();

    // Calculate date range based on filter
    switch (timeFilter) {
      case 'today':
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'custom':
        if (req.query.startDate && req.query.endDate) {
          startDate = new Date(req.query.startDate);
          endDate = new Date(req.query.endDate);
        }
        break;
    }

    // Get referrals within date range
    const referrals = await Referral.find({
      doctor: doctorId,
      referralDate: { $gte: startDate, $lte: endDate }
    }).populate('product');

    // Calculate statistics
    const totalCouponClicks = referrals.reduce((sum, ref) => sum + ref.clicks, 0);
    const totalOrders = referrals.reduce((sum, ref) => sum + ref.orders, 0);
    const totalRevenue = referrals.reduce((sum, ref) => sum + ref.revenue, 0);
    const totalLinks = referrals.length;

    // Get referral overview data
    const referralOverview = await Referral.find({
      doctor: doctorId,
      referralDate: { $gte: startDate, $lte: endDate }
    })
    .populate('product')
    .sort({ referralDate: -1 })
    .limit(8);

    res.json({
      statistics: {
        totalCouponClicks,
        totalOrders,
        totalRevenue,
        totalLinks
      },
      referralOverview,
      timeFilter
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/affiliate/referral-tool
// @desc    Get referral tool data for specific product
// @access  Private
router.get('/referral-tool/:productId', auth, async (req, res) => {
  try {
    const { productId } = req.params;
    const doctorId = req.doctor.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    // Get doctor's affiliate code
    const doctor = await Doctor.findById(doctorId);
    
    // Generate referral link and coupon code
    const referralLink = `${product.referralLink}${doctor.affiliateCode}`;
    const couponCode = `AMU${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    res.json({
      product,
      referralLink,
      couponCode,
      cartDiscountCode: doctor.cartDiscountCode
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/affiliate/create-referral
// @desc    Create a new referral
// @access  Private
router.post('/create-referral', auth, async (req, res) => {
  try {
    const {
      productId,
      patientName,
      patientGender,
      referralTime
    } = req.body;

    const doctorId = req.doctor.id;

    // Validate product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }

    // Create new referral
    const referral = new Referral({
      doctor: doctorId,
      product: productId,
      patientName,
      patientGender,
      referralTime,
      commission: product.commission,
      referralLink: `${product.referralLink}${req.doctor.affiliateCode}`
    });

    await referral.save();

    // Update product statistics
    product.totalReferrals += 1;
    await product.save();

    res.json(referral);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/affiliate/earning-history
// @desc    Get earning history
// @access  Private
router.get('/earning-history', auth, async (req, res) => {
  try {
    const doctorId = req.doctor.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const search = req.query.search || '';

    let query = { doctor: doctorId };
    
    if (search) {
      query.$or = [
        { 'product.name': { $regex: search, $options: 'i' } },
        { patientName: { $regex: search, $options: 'i' } }
      ];
    }

    const earnings = await Referral.find(query)
      .populate('product')
      .sort({ referralDate: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Referral.countDocuments(query);

    res.json({
      earnings,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit
      }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/affiliate/products
// @desc    Get all products for referral
// @access  Private
router.get('/products', auth, async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .select('name description image price commission productCode')
      .sort({ name: 1 });

    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
