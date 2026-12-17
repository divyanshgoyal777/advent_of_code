const { program } = require("./input");
const { executeMachine } = require("./part1");

const getMatch = (min, max, target) => {
  for (let i = min; i <= max; i++) {
    for (let j = min; j <= max; j++) {
      const newProgram = [...program];

      newProgram[1] = i;
      newProgram[2] = j;

      const output = executeMachine(newProgram);

      if (output[0] === target) {
        return { i, j };
      }
    }
  }
  return { i: undefined, j: undefined };
};

console.log(getMatch(0, 99, 19690720));
