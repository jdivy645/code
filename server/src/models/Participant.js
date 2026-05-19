const mongoose = require('mongoose');
const { DISTRICTS, USER_CATEGORIES } = require('./Calculation');

const participantSchema = new mongoose.Schema(
  {
    participantCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      maxlength: 32,
    },
    displayName: {
      type: String,
      default: null,
      trim: true,
      maxlength: 50,
    },
    district: {
      type: String,
      enum: DISTRICTS,
      default: 'Not specified',
      index: true,
    },
    userCategory: {
      type: String,
      enum: USER_CATEGORIES,
      default: 'Not specified',
      index: true,
    },
    totalEntries: { type: Number, default: 0 },
    electricityEntries: { type: Number, default: 0 },
    vehicleEntries: { type: Number, default: 0 },
    totalCarbonSavedKg: { type: Number, default: 0 },
    totalVehicleEmissionKg: { type: Number, default: 0 },
    netGreenImpactKg: { type: Number, default: 0 },
    ecoScore: { type: Number, default: 0, index: true },
    badgeLevel: { type: String, default: 'Green Participant' },
    lastContributionAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

participantSchema.index({ totalCarbonSavedKg: -1 });
participantSchema.index({ district: 1, totalCarbonSavedKg: -1 });

module.exports = mongoose.model('Participant', participantSchema);
