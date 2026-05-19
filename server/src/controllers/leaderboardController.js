const mongoose = require('mongoose');
const Participant = require('../models/Participant');
const Calculation = require('../models/Calculation');
const { getBadgeLevel, getCertificateEligibility } = require('../utils/badge');

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

function dbGate(res) {
  if (isDbReady()) return true;
  res.status(503).json({
    success: false,
    code: 'DB_UNAVAILABLE',
    message: 'Database is not reachable right now.',
  });
  return false;
}

const ALLOWED_DISTRICTS = Calculation.DISTRICTS;
const ALLOWED_CATEGORIES = Calculation.USER_CATEGORIES;

// sort key → mongo sort doc (always tie-break consistently so rank is stable)
const SORT_MAP = {
  carbonSaved: { totalCarbonSavedKg: -1, ecoScore: -1, electricityEntries: -1, createdAt: 1 },
  ecoScore: { ecoScore: -1, totalCarbonSavedKg: -1, electricityEntries: -1, createdAt: 1 },
  netImpact: { netGreenImpactKg: -1, totalCarbonSavedKg: -1, createdAt: 1 },
  entries: { totalEntries: -1, totalCarbonSavedKg: -1, createdAt: 1 },
  latest: { lastContributionAt: -1, totalCarbonSavedKg: -1 },
};

function buildFilter(query) {
  const filter = {};
  const district = query.district;
  if (district && district !== 'all' && ALLOWED_DISTRICTS.includes(district)) {
    filter.district = district;
  }
  const category = query.category;
  if (category && category !== 'all' && ALLOWED_CATEGORIES.includes(category)) {
    filter.userCategory = category;
  }
  return filter;
}

function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function serialize(p, rank) {
  const cert = getCertificateEligibility({
    totalCarbonSavedKg: p.totalCarbonSavedKg,
    totalEntries: p.totalEntries,
  });
  return {
    rank,
    participantCode: p.participantCode,
    displayName: p.displayName || null,
    district: p.district,
    userCategory: p.userCategory,
    totalEntries: p.totalEntries || 0,
    electricityEntries: p.electricityEntries || 0,
    vehicleEntries: p.vehicleEntries || 0,
    totalCarbonSavedKg: round2(p.totalCarbonSavedKg || 0),
    totalVehicleEmissionKg: round2(p.totalVehicleEmissionKg || 0),
    netGreenImpactKg: round2(p.netGreenImpactKg || 0),
    ecoScore: p.ecoScore || 0,
    badgeLevel: p.badgeLevel || getBadgeLevel(p.totalCarbonSavedKg || 0),
    certificateEligible: cert.eligible,
    lastContributionAt: p.lastContributionAt,
  };
}

async function getLeaderboard(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const sortKey = SORT_MAP[req.query.sort] ? req.query.sort : 'carbonSaved';
    const sort = SORT_MAP[sortKey];
    const filter = buildFilter(req.query);

    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const skip = (page - 1) * limit;

    // Hide participants who never logged a real entry — keeps the board tidy.
    filter.totalEntries = { $gte: 1 };

    const [items, total] = await Promise.all([
      Participant.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      Participant.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        items: items.map((p, i) => serialize(p, skip + i + 1)),
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
        sort: sortKey,
        filter: {
          district: filter.district || 'all',
          category: filter.userCategory || 'all',
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getMyRank(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const code = String(req.params.participantCode || '').trim().toUpperCase();
    const me = await Participant.findOne({ participantCode: code }).lean();
    if (!me) {
      return res.status(404).json({ success: false, message: 'Participant not found.' });
    }

    // Overall rank: count participants with strictly higher carbon saved.
    // (Ties on totalCarbonSavedKg are broken by ecoScore, but the overall ordinal
    // here is what users care about — "you are #N out of M".)
    const [overallHigher, districtHigher] = await Promise.all([
      Participant.countDocuments({
        totalEntries: { $gte: 1 },
        $or: [
          { totalCarbonSavedKg: { $gt: me.totalCarbonSavedKg } },
          {
            totalCarbonSavedKg: me.totalCarbonSavedKg,
            ecoScore: { $gt: me.ecoScore },
          },
        ],
      }),
      Participant.countDocuments({
        district: me.district,
        totalEntries: { $gte: 1 },
        $or: [
          { totalCarbonSavedKg: { $gt: me.totalCarbonSavedKg } },
          {
            totalCarbonSavedKg: me.totalCarbonSavedKg,
            ecoScore: { $gt: me.ecoScore },
          },
        ],
      }),
    ]);

    const overallTotal = await Participant.countDocuments({ totalEntries: { $gte: 1 } });

    res.json({
      success: true,
      data: {
        ...serialize(me, overallHigher + 1),
        overallRank: overallHigher + 1,
        districtRank: districtHigher + 1,
        overallTotal,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getLeaderboard, getMyRank };
