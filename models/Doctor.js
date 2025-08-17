const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    default: 'Doctor',
    enum: ['Doctor', 'Admin']
  },
  specialization: {
    type: String,
    trim: true
  },
  profilePicture: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  licenseNumber: {
    type: String,
    unique: true,
    trim: true
  },
  experience: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  affiliateCode: {
    type: String,
    unique: true,
    required: true
  },
  cartDiscountCode: {
    type: String,
    unique: true,
    required: true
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
  },
  totalLinks: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Hash password before saving
doctorSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Generate affiliate code if not exists
doctorSchema.pre('save', function(next) {
  if (!this.affiliateCode) {
    this.affiliateCode = 'DR' + this.name.replace(/\s+/g, '').toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  }
  if (!this.cartDiscountCode) {
    this.cartDiscountCode = 'DR' + this.name.replace(/\s+/g, '').toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  }
  next();
});

// Compare password method
doctorSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Doctor', doctorSchema);
