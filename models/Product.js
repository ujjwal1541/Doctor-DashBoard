const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    trim: true
  },
  commission: {
    type: Number,
    default: 15, // Default 15% commission
    min: 0,
    max: 100
  },
  isActive: {
    type: Boolean,
    default: true
  },
  productCode: {
    type: String,
    unique: true,
    required: true
  },
  referralLink: {
    type: String,
    default: ''
  },
  totalReferrals: {
    type: Number,
    default: 0
  },
  totalOrders: {
    type: Number,
    default: 0
  },
  totalRevenue: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Generate product code if not exists
productSchema.pre('save', function(next) {
  if (!this.productCode) {
    this.productCode = 'AMU' + Math.random().toString(36).substr(2, 6).toUpperCase();
  }
  if (!this.referralLink) {
    this.referralLink = `https://www.amrutam.global/${this.name.toLowerCase().replace(/\s+/g, '-')}?ref=`;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
