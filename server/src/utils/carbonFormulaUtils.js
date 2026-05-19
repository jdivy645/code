function round2(n) {
  return Number((Math.round((Number(n) + Number.EPSILON) * 100) / 100).toFixed(2));
}

function calculateTwoWheelerEmission(km) {
  return round2((km / 35) * 2.31);
}

function calculateFourWheelerPetrolEmission(km) {
  return round2((km / 13) * 2.31);
}

function calculateFourWheelerDieselEmission(km) {
  return round2((km / 15) * 2.68);
}

function calculateElectricityCarbonSaved(monthlyUnits, zeroHours) {
  return round2(monthlyUnits * zeroHours * 0.001134);
}

function firstNumber(text) {
  const m = String(text).match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function allNumbers(text) {
  const matches = String(text).match(/(\d+(?:\.\d+)?)/g) || [];
  return matches.map(Number);
}

function detectVehicleType(text) {
  const t = String(text).toLowerCase();
  if (/\b(2[\s-]?wheeler|two[\s-]?wheeler|bike|scooter|motorcycle|scooty|bike|gaadi)\b/.test(t)) {
    return 'twoWheeler';
  }
  if (/\b(4[\s-]?wheeler|four[\s-]?wheeler|car|sedan|suv|hatchback)\b/.test(t)) {
    return 'fourWheeler';
  }
  return null;
}

function detectFuelType(text) {
  const t = String(text).toLowerCase();
  if (/\bdiesel\b/.test(t)) return 'diesel';
  if (/\bpetrol|gasoline|gas\b/.test(t)) return 'petrol';
  return null;
}

function detectKm(text) {
  const t = String(text).toLowerCase();
  const km = t.match(/(\d+(?:\.\d+)?)\s*(?:km|kilo|kilometers?|kilometres?)/);
  if (km) return Number(km[1]);
  return null;
}

function detectElectricity(text) {
  const t = String(text).toLowerCase();
  // Match number-then-keyword OR keyword-then-number for either side.
  const unitsAfter = t.match(/(\d+(?:\.\d+)?)\s*(?:units?|kwh|kw[\-\s]?h|bijli)/);
  const unitsBefore = t.match(/(?:units?|kwh|monthly|bijli)[^\d]{0,18}(\d+(?:\.\d+)?)/);
  const hoursAfter = t.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|hr|ghante)/);
  const hoursBefore = t.match(/(?:zero[\s-]?hours?|hours?|ghante)[^\d]{0,18}(\d+(?:\.\d+)?)/);
  const units = unitsAfter || unitsBefore;
  const hours = hoursAfter || hoursBefore;
  return {
    monthlyUnits: units ? Number(units[1]) : null,
    zeroHours: hours ? Number(hours[1]) : null,
  };
}

/**
 * Try to fully calculate a vehicle/electricity result purely from the message.
 * Returns { reply, topic } when successful; otherwise null.
 */
function tryLocalCalculation(message, pageContext = {}) {
  const text = String(message || '');
  const lower = text.toLowerCase();

  // ELECTRICITY
  const looksElectricity =
    /electric|bijli|kwh|units?\b|zero[\s-]?hours?|saving/.test(lower) ||
    pageContext.calculatorType === 'electricity';

  if (looksElectricity) {
    const { monthlyUnits, zeroHours } = detectElectricity(text);
    if (monthlyUnits != null && zeroHours != null) {
      const kg = calculateElectricityCarbonSaved(monthlyUnits, zeroHours);
      return {
        topic: 'electricity',
        reply:
          `Electricity carbon-saved formula: \`monthlyUnits × zeroHours × 0.001134\`.\n` +
          `So, ${monthlyUnits} × ${zeroHours} × 0.001134 = **${kg} kg**.\n` +
          `Your estimated carbon saved is **${kg} kg**.`,
      };
    }
  }

  // VEHICLE
  const km = detectKm(text);
  const vehicle = detectVehicleType(text);
  let fuel = detectFuelType(text);

  if (km != null && vehicle) {
    if (vehicle === 'twoWheeler') {
      const kg = calculateTwoWheelerEmission(km);
      return {
        topic: 'fuel',
        reply:
          `For a 2-wheeler, fuel is considered **petrol**. Formula: \`(km / 35) × 2.31\`.\n` +
          `So, (${km} / 35) × 2.31 = **${kg} kg CO₂**.\n` +
          `Your estimated carbon emission is **${kg} kg CO₂**.`,
      };
    }
    if (vehicle === 'fourWheeler') {
      if (!fuel) {
        return {
          topic: 'fuel',
          reply:
            `You travelled ${km} km by 4-wheeler. Is your fuel **petrol** or **diesel**? ` +
            `That changes the formula: petrol uses \`(km / 13) × 2.31\` and diesel uses \`(km / 15) × 2.68\`.`,
        };
      }
      if (fuel === 'petrol') {
        const kg = calculateFourWheelerPetrolEmission(km);
        return {
          topic: 'fuel',
          reply:
            `4-wheeler petrol formula: \`(km / 13) × 2.31\`.\n` +
            `So, (${km} / 13) × 2.31 = **${kg} kg CO₂**.\n` +
            `Your estimated carbon emission is **${kg} kg CO₂**.`,
        };
      }
      if (fuel === 'diesel') {
        const kg = calculateFourWheelerDieselEmission(km);
        return {
          topic: 'fuel',
          reply:
            `4-wheeler diesel formula: \`(km / 15) × 2.68\`.\n` +
            `So, (${km} / 15) × 2.68 = **${kg} kg CO₂**.\n` +
            `Your estimated carbon emission is **${kg} kg CO₂**.`,
        };
      }
    }
  }

  return null;
}

module.exports = {
  round2,
  calculateTwoWheelerEmission,
  calculateFourWheelerPetrolEmission,
  calculateFourWheelerDieselEmission,
  calculateElectricityCarbonSaved,
  tryLocalCalculation,
  detectVehicleType,
  detectFuelType,
  detectKm,
  detectElectricity,
  firstNumber,
  allNumbers,
};
