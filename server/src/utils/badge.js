// Single source of truth for badge tiers + eco-score formula.
// Mirrored by client/src/utils/badge.js — keep them in sync.

const BADGE_LEVELS = {
  PARTICIPANT: 'Green Participant',
  BRONZE: 'Bronze Green Contributor',
  SILVER: 'Silver Green Contributor',
  GOLD: 'Gold Green Contributor',
  PLATINUM: 'Platinum Green Champion',
  DISTRICT_CHAMPION: 'District Green Champion',
};

function getBadgeLevel(totalCarbonSavedKg, { isDistrictChampion = false } = {}) {
  if (isDistrictChampion) return BADGE_LEVELS.DISTRICT_CHAMPION;
  const kg = Number(totalCarbonSavedKg) || 0;
  if (kg >= 100) return BADGE_LEVELS.PLATINUM;
  if (kg >= 50) return BADGE_LEVELS.GOLD;
  if (kg >= 10) return BADGE_LEVELS.SILVER;
  if (kg >= 1) return BADGE_LEVELS.BRONZE;
  return BADGE_LEVELS.PARTICIPANT;
}

// Per spec §22.2 — carbon saving is the main signal; vehicle emission penalises lightly.
function computeEcoScore({
  totalCarbonSavedKg = 0,
  totalVehicleEmissionKg = 0,
  electricityEntries = 0,
  totalEntries = 0,
} = {}) {
  const participationBonus = totalEntries >= 5 ? 25 : 0;
  const emissionPenalty = Math.min(totalVehicleEmissionKg, totalCarbonSavedKg * 2);
  const raw =
    totalCarbonSavedKg * 10 +
    electricityEntries * 5 +
    participationBonus -
    emissionPenalty;
  return Math.max(0, Math.round(raw));
}

// Certificate eligibility tiers — used by Phase 4 too, but exposed now so the
// result card can show "eligible for a certificate" hints.
function getCertificateEligibility({ totalCarbonSavedKg = 0, totalEntries = 0 } = {}) {
  const kg = Number(totalCarbonSavedKg) || 0;
  if (kg >= 50) return { eligible: true, type: 'Green Achievement' };
  if (kg >= 1) return { eligible: true, type: 'Green Contribution' };
  if (totalEntries >= 1) return { eligible: true, type: 'Participation' };
  return { eligible: false, type: null };
}

module.exports = {
  BADGE_LEVELS,
  getBadgeLevel,
  computeEcoScore,
  getCertificateEligibility,
};
