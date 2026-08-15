const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ['Apartment', 'House', 'Villa', 'Studio', 'Condo', 'Room'],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    location: {
      city: { type: String, required: true },
      state: { type: String },
      address: { type: String, required: true },
      zipCode: { type: String },
      country: { type: String, default: 'USA' },
    },
    amenities: [{ type: String }],
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    areaSqft: { type: Number },
    furnishing: {
      type: String,
      enum: ['Furnished', 'Semi-Furnished', 'Unfurnished'],
      default: 'Furnished',
    },
    featured: { type: Boolean, default: false },
    rating: { type: Number, default: 4.8, min: 1, max: 5 },
    reviewsCount: { type: Number, default: 12 },
    images: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

propertySchema.index({ 'location.city': 1, price: 1, type: 1, furnishing: 1 });
propertySchema.index({ title: 'text', description: 'text', 'location.city': 'text', 'location.address': 'text' });

module.exports = mongoose.model('Property', propertySchema);

