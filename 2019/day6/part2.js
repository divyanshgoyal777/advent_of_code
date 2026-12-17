// const { input } = require("./input");
// const input = `COM)B
// B)C
// C)D
// D)E
// E)F
// B)G
// G)H
// D)I
// E)J
// J)K
// K)L
// K)YOU
// I)SAN`;

const getOrbit = (input) => {
  const lines = input.trim().split("\n");
  const orbit = {};

  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split(")");
    orbit[parts[1]] = parts[0];
  }

  return orbit;
};

const getTotalOrbits = (orbit, current, path) => {
  while (current) {
    path.push(current);
    current = orbit[current];
  }

  return path;
};

const orbit = getOrbit(input);

const path1 = getTotalOrbits(orbit, "SAN", []).reverse();
const path2 = getTotalOrbits(orbit, "YOU", []).reverse();

while (true) {
  if (path1[0] === path2[0]) {
    path1.shift();
    path2.shift();
  } else {
    path1.pop();
    path2.pop();
    break;
  }
}

const count = path1.length + path2.length;

console.log(count);
