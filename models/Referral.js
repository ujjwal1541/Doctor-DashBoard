const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  patientGender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  referralDate: {
    type: Date,
    default: Date.now
  },
  referralTime: {
    type: String,
    required: true
  },
  couponCode: {
    type: String,
    required: true,
    unique: true
  },
  referralLink: {
    type: String,
    required: true
  },
  commission: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  clicks: {
    type: Number,
    default: 0
  },
  orders: {
    type: Number,
    default: 0
  },
  revenue: {
    type: Number,
    default: 0
  },
  earnings: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Pending', 'Paid', 'Cancelled'],
    default: 'Pending'
  },
  isNew: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate earnings based on commission and revenue
referralSchema.pre('save', function(next) {
  if (this.revenue > 0 && this.commission > 0) {
    this.earnings = (this.revenue * this.commission) / 100;
  }
  next();
});

// Generate coupon code if not exists
referralSchema.pre('save', function(next) {
  if (!this.couponCode) {
    this.couponCode = 'AMU' + Math.random().toString(36).substr(2, 6).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Referral', referralSchema);
