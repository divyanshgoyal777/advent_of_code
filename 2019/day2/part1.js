const { testCase } = require("./input");

const machine = {
  program: [...testCase],
  index: 0,
  isHalt: false,
};

const getAddresses = (machine) =>
  machine.program.slice(machine.index + 1, machine.index + 4);

const add = (machine) => {
  const [firstAddress, secondAddress, resultAddress] = getAddresses(machine);
  machine.program[resultAddress] =
    machine.program[firstAddress] + machine.program[secondAddress];
  machine.index += 4;
};

const multiply = (machine) => {
  const [firstAddress, secondAddress, resultAddress] = getAddresses(machine);
  machine.program[resultAddress] =
    machine.program[firstAddress] * machine.program[secondAddress];
  machine.index += 4;
};

const execute = (machine) => {
  while (!machine.isHalt) {
    switch (machine.program[machine.index]) {
      case 1:
        add(machine);
        break;
      case 2:
        multiply(machine);
        break;
      case 99:
        machine.isHalt = true;
        break;
      default:
        return machine.program;
    }
  }

  return machine.program;
};

const executeMachine = (program) => {
  const newProgram = [...program];
  const machine = { program: newProgram, index: 0, isHalt: false };
  return execute(machine);
};

console.log(executeMachine([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]));

console.log(execute(machine));

module.exports = { execute, executeMachine };
