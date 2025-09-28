const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  category: {
    type: String,
    trim: true,
    default: 'General'
  },
  sku: {
    type: String,
    unique: true,
    trim: true
  },
  lowStockThreshold: {
    type: Number,
    default: 10,
    min: 0
  }
}, {
  timestamps: true
});

// Generate SKU if not provided
productSchema.pre('save', function(next) {
  if (!this.sku) {
    this.sku = `SKU-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
  }
  next();
});

// Virtual for low stock alert
productSchema.virtual('isLowStock').get(function() {
  return this.stock <= this.lowStockThreshold;
});

module.exports = mongoose.model('Product', productSchema);
