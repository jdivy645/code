// Mirror of server/src/utils/badge.js — keep in sync.

export const BADGE_LEVELS = {
  PARTICIPANT: 'Green Participant',
  BRONZE: 'Bronze Green Contributor',
  SILVER: 'Silver Green Contributor',
  GOLD: 'Gold Green Contributor',
  PLATINUM: 'Platinum Green Champion',
  DISTRICT_CHAMPION: 'District Green Champion',
};

export function getBadgeLevel(totalCarbonSavedKg, { isDistrictChampion = false } = {}) {
  if (isDistrictChampion) return BADGE_LEVELS.DISTRICT_CHAMPION;
  const kg = Number(totalCarbonSavedKg) || 0;
  if (kg >= 100) return BADGE_LEVELS.PLATINUM;
  if (kg >= 50) return BADGE_LEVELS.GOLD;
  if (kg >= 10) return BADGE_LEVELS.SILVER;
  if (kg >= 1) return BADGE_LEVELS.BRONZE;
  return BADGE_LEVELS.PARTICIPANT;
}

export function getBadgeStyle(level) {
  switch (level) {
    case BADGE_LEVELS.PLATINUM:
      return { ring: 'ring-emerald-700', text: 'text-emerald-900', bg: 'bg-emerald-50', dot: 'bg-emerald-700' };
    case BADGE_LEVELS.GOLD:
      return { ring: 'ring-amber-500', text: 'text-amber-900', bg: 'bg-amber-50', dot: 'bg-amber-500' };
    case BADGE_LEVELS.SILVER:
      return { ring: 'ring-slate-400', text: 'text-slate-800', bg: 'bg-slate-50', dot: 'bg-slate-400' };
    case BADGE_LEVELS.BRONZE:
      return { ring: 'ring-orange-500', text: 'text-orange-900', bg: 'bg-orange-50', dot: 'bg-orange-500' };
    case BADGE_LEVELS.DISTRICT_CHAMPION:
      return { ring: 'ring-emerald-800', text: 'text-emerald-900', bg: 'bg-emerald-100', dot: 'bg-emerald-800' };
    default:
      return { ring: 'ring-green-500', text: 'text-green-900', bg: 'bg-green-50', dot: 'bg-green-500' };
  }
}
