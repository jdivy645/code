const mongoose = require('mongoose');
const Calculation = require('../models/Calculation');

function dbReady(res) {
  if (mongoose.connection.readyState === 1) return true;
  res.status(503).json({
    success: false,
    code: 'DB_UNAVAILABLE',
    message: 'Database is not reachable. Dashboard data is unavailable until MongoDB is running.',
  });
  return false;
}

function buildMatch(query) {
  const match = {};
  if (query.type && ['vehicle', 'electricity'].includes(query.type)) {
    match.calculatorType = query.type;
  }
  if (query.district) {
    match.district = query.district;
  }
  if (query.from || query.to) {
    match.createdAt = {};
    if (query.from) match.createdAt.$gte = new Date(query.from);
    if (query.to) match.createdAt.$lte = new Date(query.to);
  }
  return match;
}

async function getSummary(req, res, next) {
  try {
    if (!dbReady(res)) return;
    const match = buildMatch(req.query);

    // Run summary, top-district, and active-district queries in parallel.
    const [statsArr, topDistrictArr, activeDistrictsArr] = await Promise.all([
      Calculation.aggregate([
        { $match: match },
        {
          $group: {
            _id: null,
            totalSubmissions: { $sum: 1 },
            totalCarbonValueKg: { $sum: '$resultKg' },
            totalVehicleCarbonKg: {
              $sum: { $cond: [{ $eq: ['$calculatorType', 'vehicle'] }, '$resultKg', 0] },
            },
            totalElectricitySavedKg: {
              $sum: { $cond: [{ $eq: ['$calculatorType', 'electricity'] }, '$resultKg', 0] },
            },
            vehicleSubmissionCount: {
              $sum: { $cond: [{ $eq: ['$calculatorType', 'vehicle'] }, 1, 0] },
            },
            electricitySubmissionCount: {
              $sum: { $cond: [{ $eq: ['$calculatorType', 'electricity'] }, 1, 0] },
            },
            averageResultKg: { $avg: '$resultKg' },
          },
        },
      ]),
      Calculation.aggregate([
        { $match: { ...match, district: { $ne: 'Not specified' } } },
        {
          $group: {
            _id: '$district',
            totalSavedKg: {
              $sum: { $cond: [{ $eq: ['$calculatorType', 'electricity'] }, '$resultKg', 0] },
            },
            records: { $sum: 1 },
          },
        },
        { $sort: { totalSavedKg: -1, records: -1 } },
        { $limit: 1 },
      ]),
      Calculation.aggregate([
        { $match: match },
        { $group: { _id: '$district' } },
        { $count: 'count' },
      ]),
    ]);

    const data = statsArr[0] || {
      totalSubmissions: 0,
      totalCarbonValueKg: 0,
      totalVehicleCarbonKg: 0,
      totalElectricitySavedKg: 0,
      vehicleSubmissionCount: 0,
      electricitySubmissionCount: 0,
      averageResultKg: 0,
    };

    const round = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
    const safeDiv = (n, d) => (d > 0 ? n / d : 0);

    const netGreenImpactKg = (data.totalElectricitySavedKg || 0) - (data.totalVehicleCarbonKg || 0);
    const averageSavedPerEntry = safeDiv(data.totalElectricitySavedKg || 0, data.electricitySubmissionCount || 0);
    const averageVehiclePerTrip = safeDiv(data.totalVehicleCarbonKg || 0, data.vehicleSubmissionCount || 0);

    res.json({
      success: true,
      data: {
        totalSubmissions: data.totalSubmissions || 0,
        totalCarbonValueKg: round(data.totalCarbonValueKg || 0),
        totalVehicleCarbonKg: round(data.totalVehicleCarbonKg || 0),
        totalElectricitySavedKg: round(data.totalElectricitySavedKg || 0),
        netGreenImpactKg: round(netGreenImpactKg),
        vehicleSubmissionCount: data.vehicleSubmissionCount || 0,
        electricitySubmissionCount: data.electricitySubmissionCount || 0,
        averageResultKg: round(data.averageResultKg || 0),
        averageSavedPerEntry: round(averageSavedPerEntry),
        averageVehiclePerTrip: round(averageVehiclePerTrip),
        activeDistricts: activeDistrictsArr[0]?.count || 0,
        topDistrict: topDistrictArr[0]?._id || null,
        topDistrictSavedKg: round(topDistrictArr[0]?.totalSavedKg || 0),
        mostUsedCalculatorType:
          (data.vehicleSubmissionCount || 0) >= (data.electricitySubmissionCount || 0)
            ? 'vehicle'
            : 'electricity',
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getCharts(req, res, next) {
  try {
    if (!dbReady(res)) return;
    const match = buildMatch(req.query);

    const timeSeriesAgg = await Calculation.aggregate([
      { $match: match },
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
          vehicleKg: {
            $sum: { $cond: [{ $eq: ['$calculatorType', 'vehicle'] }, '$resultKg', 0] },
          },
          electricityKg: {
            $sum: { $cond: [{ $eq: ['$calculatorType', 'electricity'] }, '$resultKg', 0] },
          },
          submissions: { $sum: 1 },
        },
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
    ]);

    const timeSeries = timeSeriesAgg.map((r) => ({
      date: `${r._id.y}-${String(r._id.m).padStart(2, '0')}`,
      vehicleKg: Math.round((r.vehicleKg + Number.EPSILON) * 100) / 100,
      electricityKg: Math.round((r.electricityKg + Number.EPSILON) * 100) / 100,
      submissions: r.submissions,
    }));

    const calculatorTypeAgg = await Calculation.aggregate([
      { $match: match },
      { $group: { _id: '$calculatorType', value: { $sum: 1 } } },
    ]);
    const calculatorTypeDistribution = calculatorTypeAgg.map((r) => ({
      name: r._id === 'vehicle' ? 'Vehicle' : 'Electricity',
      value: r.value,
    }));

    const vehicleTypeAgg = await Calculation.aggregate([
      { $match: { ...match, calculatorType: 'vehicle' } },
      { $group: { _id: '$vehicle.vehicleType', value: { $sum: 1 } } },
    ]);
    const vehicleTypeDistribution = vehicleTypeAgg
      .filter((r) => r._id)
      .map((r) => ({
        name: r._id === 'twoWheeler' ? 'Two Wheeler' : 'Four Wheeler',
        value: r.value,
      }));

    const fuelAgg = await Calculation.aggregate([
      { $match: { ...match, calculatorType: 'vehicle' } },
      { $group: { _id: '$vehicle.fuelType', value: { $sum: 1 } } },
    ]);
    const fuelTypeDistribution = fuelAgg
      .filter((r) => r._id)
      .map((r) => ({
        name: r._id.charAt(0).toUpperCase() + r._id.slice(1),
        value: r.value,
      }));

    const districtAgg = await Calculation.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$district',
          totalKg: { $sum: '$resultKg' },
          submissions: { $sum: 1 },
        },
      },
      { $sort: { totalKg: -1 } },
      { $limit: 10 },
    ]);
    const districtWiseTotals = districtAgg.map((r) => ({
      district: r._id || 'Not specified',
      totalKg: Math.round((r.totalKg + Number.EPSILON) * 100) / 100,
      submissions: r.submissions,
    }));

    res.json({
      success: true,
      data: {
        timeSeries,
        calculatorTypeDistribution,
        vehicleTypeDistribution,
        fuelTypeDistribution,
        districtWiseTotals,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getRecent(req, res, next) {
  try {
    if (!dbReady(res)) return;
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
    const recent = await Calculation.find({}, {
      calculatorType: 1,
      district: 1,
      resultKg: 1,
      createdAt: 1,
      'vehicle.vehicleType': 1,
      'vehicle.fuelType': 1,
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json({ success: true, data: recent });
  } catch (err) {
    next(err);
  }
}

module.exports = { getSummary, getCharts, getRecent };
