const mongoose = require('mongoose');
const { DISTRICTS, USER_CATEGORIES } = require('./Calculation');

const CERTIFICATE_TYPES = ['Participation', 'Green Contribution', 'Green Achievement'];

const certificateSchema = new mongoose.Schema(
  {
    // Public, URL-safe identifier used for download + verification (no PII).
    certificateId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      maxlength: 32,
    },
    participantCode: {
      type: String,
      required: true,
      index: true,
      trim: true,
      maxlength: 32,
    },
    // What the user chose to display on the cert. Never required, never linked
    // to an account; just the same anonymous display name used elsewhere.
    displayName: {
      type: String,
      default: null,
      trim: true,
      maxlength: 50,
    },
    certificateType: {
      type: String,
      enum: CERTIFICATE_TYPES,
      required: true,
    },
    badgeLevel: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      enum: DISTRICTS,
      default: 'Not specified',
    },
    userCategory: {
      type: String,
      enum: USER_CATEGORIES,
      default: 'Not specified',
    },
    // Snapshot of impact at generation time — we re-render PDFs on demand from
    // this snapshot so old certificates stay consistent even after new entries.
    totalEntries: { type: Number, default: 0 },
    electricityEntries: { type: Number, default: 0 },
    vehicleEntries: { type: Number, default: 0 },
    totalCarbonSavedKg: { type: Number, default: 0 },
    totalVehicleEmissionKg: { type: Number, default: 0 },
    netGreenImpactKg: { type: Number, default: 0 },
    ecoScore: { type: Number, default: 0 },
    issuedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

// One certificate per participant per badge level — re-issuing the same award
// would just clutter the verify page and confuse the user.
certificateSchema.index(
  { participantCode: 1, badgeLevel: 1 },
  { unique: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
module.exports.CERTIFICATE_TYPES = CERTIFICATE_TYPES;
