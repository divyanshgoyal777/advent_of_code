const { input } = require("./input");

const getFuelRequired = (mass) => Math.floor(mass / 3) - 2;

const getAllFuel = (mass) => {
  const fuel = getFuelRequired(mass);

  if (fuel <= 0) return 0;

  return fuel + getAllFuel(fuel);
};

const getSum = (input) =>
  input.reduce((sum, mass) => sum + getAllFuel(mass), 0);

console.log(getSum(input));

console.log(getAllFuel(12));
console.log(getAllFuel(14));
console.log(getAllFuel(1969));
console.log(getAllFuel(100756));

module.exports = { getSum, getAllFuel };
