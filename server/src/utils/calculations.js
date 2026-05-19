function roundToTwo(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function calculateVehicleCarbon({ kmTravelled, vehicleType, fuelType }) {
  const km = Number(kmTravelled);

  if (!Number.isFinite(km) || km <= 0) {
    throw new Error('Kilometers travelled must be greater than 0.');
  }

  if (vehicleType === 'twoWheeler') {
    return {
      carbonKg: roundToTwo((km / 35) * 2.31),
      fuelType: 'petrol',
      formulaUsed: '(kmTravelled / 35) * 2.31',
    };
  }

  if (vehicleType === 'fourWheeler') {
    if (fuelType === 'petrol') {
      return {
        carbonKg: roundToTwo((km / 13) * 2.31),
        fuelType: 'petrol',
        formulaUsed: '(kmTravelled / 13) * 2.31',
      };
    }
    if (fuelType === 'diesel') {
      return {
        carbonKg: roundToTwo((km / 15) * 2.68),
        fuelType: 'diesel',
        formulaUsed: '(kmTravelled / 15) * 2.68',
      };
    }
    throw new Error('Fuel type is required for four-wheeler (petrol or diesel).');
  }

  throw new Error('Invalid vehicle selection.');
}

function calculateElectricityCarbonSaved({ monthlyUnits, zeroHours }) {
  const units = Number(monthlyUnits);
  const hours = Number(zeroHours);

  if (!Number.isFinite(units) || units < 0) {
    throw new Error('Monthly units must be 0 or greater.');
  }
  if (!Number.isFinite(hours) || hours < 0) {
    throw new Error('Zero-use hours must be 0 or greater.');
  }

  return {
    carbonSavedKg: roundToTwo(units * hours * 0.001134),
    formulaUsed: 'monthlyUnits * zeroHours * 0.001134',
  };
}

module.exports = {
  roundToTwo,
  calculateVehicleCarbon,
  calculateElectricityCarbonSaved,
};
