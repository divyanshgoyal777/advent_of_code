const { input } = require("./input");
const { executeMachine } = require("./part1");

const getMatch = (min, max, target) => {
  for (let i = min; i <= max; i++) {
    for (let j = min; j <= max; j++) {
      const newInput = [...input];

      newInput[1] = i;
      newInput[2] = j;

      const output = executeMachine(newInput);

      if (output[0] === target) {
        return { i, j };
      }
    }
  }
  return { i: undefined, j: undefined };
};

console.log(getMatch(0, 99, 19690720));
