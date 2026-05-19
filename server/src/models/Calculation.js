const mongoose = require('mongoose');

const DISTRICTS = [
  'Ajmer','Alwar','Banswara','Baran','Barmer','Bharatpur','Bhilwara','Bikaner','Bundi','Chittorgarh',
  'Churu','Dausa','Dholpur','Dungarpur','Hanumangarh','Jaipur','Jaisalmer','Jalore','Jhalawar','Jhunjhunu',
  'Jodhpur','Karauli','Kota','Nagaur','Pali','Pratapgarh','Rajsamand','Sawai Madhopur','Sikar','Sirohi',
  'Sri Ganganagar','Tonk','Udaipur','Not specified'
];

const USER_CATEGORIES = ['Citizen','Student','Business','Factory','Office','Other','Not specified'];

const calculationSchema = new mongoose.Schema(
  {
    participantCode: {
      type: String,
      default: null,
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
    calculatorType: {
      type: String,
      enum: ['vehicle', 'electricity'],
      required: true,
      index: true,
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
    },
    vehicle: {
      kmTravelled: Number,
      vehicleType: {
        type: String,
        enum: ['twoWheeler', 'fourWheeler'],
      },
      fuelType: {
        type: String,
        enum: ['petrol', 'diesel'],
      },
      carbonKg: Number,
    },
    electricity: {
      monthlyUnits: Number,
      zeroHours: Number,
      carbonSavedKg: Number,
    },
    resultKg: {
      type: Number,
      required: true,
    },
    resultLabel: {
      type: String,
      default: 'kg',
    },
    formulaUsed: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

calculationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Calculation', calculationSchema);
module.exports.DISTRICTS = DISTRICTS;
module.exports.USER_CATEGORIES = USER_CATEGORIES;
