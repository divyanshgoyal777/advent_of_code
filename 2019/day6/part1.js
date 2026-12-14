const { input } = require("./input");

const getOrbit = (input) => {
  const lines = input.trim().split("\n");
  const orbit = {};

  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split(")");
    orbit[parts[1]] = parts[0];
  }

  return orbit;
};

const getTotalOrbits = (orbit) => {
  let count = 0;

  for (const [parent, child] of Object.entries(orbit)) {
    let current = child;
    while (current) {
      count++;
      current = orbit[current];
    }
  }

  return count;
};

const orbit = getOrbit(input);
const totalOrbits = getTotalOrbits(orbit);

console.log(totalOrbits);
