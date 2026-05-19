const mongoose = require('mongoose');
const Calculation = require('../models/Calculation');
const {
  calculateVehicleCarbon,
  calculateElectricityCarbonSaved,
} = require('../utils/calculations');

const ALLOWED_DISTRICTS = Calculation.DISTRICTS;
const ALLOWED_CATEGORIES = Calculation.USER_CATEGORIES;

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

function sanitizeDistrict(d) {
  if (!d) return 'Not specified';
  return ALLOWED_DISTRICTS.includes(d) ? d : 'Not specified';
}

function sanitizeCategory(c) {
  if (!c) return 'Not specified';
  return ALLOWED_CATEGORIES.includes(c) ? c : 'Not specified';
}

async function createCalculation(req, res, next) {
  try {
    const { calculatorType, district, userCategory, vehicle, electricity } = req.body || {};

    if (!calculatorType || !['vehicle', 'electricity'].includes(calculatorType)) {
      return res.status(400).json({ success: false, message: 'calculatorType must be "vehicle" or "electricity".' });
    }

    if (!isDbReady()) {
      return res.status(503).json({
        success: false,
        code: 'DB_UNAVAILABLE',
        message: 'Database is not reachable right now. Your calculation could not be saved.',
      });
    }

    const safeDistrict = sanitizeDistrict(district);
    const safeCategory = sanitizeCategory(userCategory);

    let saved;

    if (calculatorType === 'vehicle') {
      if (!vehicle) {
        return res.status(400).json({ success: false, message: 'vehicle payload required.' });
      }

      const { kmTravelled, vehicleType, fuelType } = vehicle;
      const result = calculateVehicleCarbon({ kmTravelled, vehicleType, fuelType });

      saved = await Calculation.create({
        calculatorType: 'vehicle',
        district: safeDistrict,
        userCategory: safeCategory,
        vehicle: {
          kmTravelled: Number(kmTravelled),
          vehicleType,
          fuelType: result.fuelType,
          carbonKg: result.carbonKg,
        },
        resultKg: result.carbonKg,
        formulaUsed: result.formulaUsed,
      });

      return res.status(201).json({
        success: true,
        message: 'Calculation saved successfully.',
        data: {
          id: saved._id,
          calculatorType: 'vehicle',
          resultKg: saved.resultKg,
          resultLabel: saved.resultLabel,
          formulaUsed: saved.formulaUsed,
          vehicle: saved.vehicle,
          district: saved.district,
          userCategory: saved.userCategory,
          createdAt: saved.createdAt,
        },
      });
    }

    // electricity
    if (!electricity) {
      return res.status(400).json({ success: false, message: 'electricity payload required.' });
    }

    const { monthlyUnits, zeroHours } = electricity;
    const result = calculateElectricityCarbonSaved({ monthlyUnits, zeroHours });

    saved = await Calculation.create({
      calculatorType: 'electricity',
      district: safeDistrict,
      userCategory: safeCategory,
      electricity: {
        monthlyUnits: Number(monthlyUnits),
        zeroHours: Number(zeroHours),
        carbonSavedKg: result.carbonSavedKg,
      },
      resultKg: result.carbonSavedKg,
      formulaUsed: result.formulaUsed,
    });

    return res.status(201).json({
      success: true,
      message: 'Calculation saved successfully.',
      data: {
        id: saved._id,
        calculatorType: 'electricity',
        resultKg: saved.resultKg,
        resultLabel: saved.resultLabel,
        formulaUsed: saved.formulaUsed,
        electricity: saved.electricity,
        district: saved.district,
        userCategory: saved.userCategory,
        createdAt: saved.createdAt,
      },
    });
  } catch (err) {
    if (err.message && /must be|required|Invalid/i.test(err.message)) {
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err.message && /buffering timed out|ECONNREFUSED|failed to connect|MongoNetworkError|MongooseServerSelectionError/i.test(err.message)) {
      return res.status(503).json({
        success: false,
        code: 'DB_UNAVAILABLE',
        message: 'Database is not reachable right now. Your calculation could not be saved.',
      });
    }
    next(err);
  }
}

module.exports = { createCalculation };
