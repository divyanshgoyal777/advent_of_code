const { input } = require("./input");

const getFuelRequired = (mass) => Math.floor(mass / 3) - 2;

// const getFuelSum = (input) => input.reduce((acc, ele) => (acc += getFuelRequired(ele)), 0);

const getFuelSum = (input) => {
  let sum = 0;

  for (const mass of input) {
    sum += getFuelRequired(mass);
  }

  return sum;
};

console.log(getFuelSum(input));

module.exports = { getFuelRequired, getFuelSum };
