export function roundToTwo(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function previewVehicleCarbon({ kmTravelled, vehicleType, fuelType }) {
  const km = Number(kmTravelled);
  if (!Number.isFinite(km) || km <= 0) return null;

  if (vehicleType === 'twoWheeler') {
    return {
      carbonKg: roundToTwo((km / 35) * 2.31),
      formulaUsed: '(kmTravelled / 35) * 2.31',
      fuelType: 'petrol',
    };
  }
  if (vehicleType === 'fourWheeler') {
    if (fuelType === 'petrol') {
      return {
        carbonKg: roundToTwo((km / 13) * 2.31),
        formulaUsed: '(kmTravelled / 13) * 2.31',
        fuelType: 'petrol',
      };
    }
    if (fuelType === 'diesel') {
      return {
        carbonKg: roundToTwo((km / 15) * 2.68),
        formulaUsed: '(kmTravelled / 15) * 2.68',
        fuelType: 'diesel',
      };
    }
  }
  return null;
}

export function previewElectricityCarbonSaved({ monthlyUnits, zeroHours }) {
  const units = Number(monthlyUnits);
  const hours = Number(zeroHours);
  if (!Number.isFinite(units) || units < 0) return null;
  if (!Number.isFinite(hours) || hours < 0) return null;
  return {
    carbonSavedKg: roundToTwo(units * hours * 0.001134),
    formulaUsed: 'monthlyUnits * zeroHours * 0.001134',
  };
}
