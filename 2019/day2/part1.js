const { input } = require("./input");

const machine = {
  input: [...input],
  index: 0,
  isHalt: false,
};

const getAddresses = (machine) =>
  machine.input.slice(machine.index + 1, machine.index + 4);

const add = (machine) => {
  const [firstAddress, secondAddress, resultAddress] = getAddresses(machine);
  machine.input[resultAddress] =
    machine.input[firstAddress] + machine.input[secondAddress];
  machine.index += 4;
};

const multiply = (machine) => {
  const [firstAddress, secondAddress, resultAddress] = getAddresses(machine);
  machine.input[resultAddress] =
    machine.input[firstAddress] * machine.input[secondAddress];
  machine.index += 4;
};

const execute = (machine) => {
  while (!machine.isHalt) {
    switch (machine.input[machine.index]) {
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
        return machine.input;
    }
  }

  return machine.input;
};

const executeMachine = (input) => {
  const newInput = [...input];
  const machine = { input: newInput, index: 0, isHalt: false };
  return execute(machine);
};

console.log(executeMachine([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]));

console.log(execute(machine));

module.exports = { execute, executeMachine };
