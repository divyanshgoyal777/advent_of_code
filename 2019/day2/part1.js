const machine = {
  input: [
    1, 12, 2, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 1, 6, 19, 1, 19, 5, 23,
    2, 13, 23, 27, 1, 10, 27, 31, 2, 6, 31, 35, 1, 9, 35, 39, 2, 10, 39, 43, 1,
    43, 9, 47, 1, 47, 9, 51, 2, 10, 51, 55, 1, 55, 9, 59, 1, 59, 5, 63, 1, 63,
    6, 67, 2, 6, 67, 71, 2, 10, 71, 75, 1, 75, 5, 79, 1, 9, 79, 83, 2, 83, 10,
    87, 1, 87, 6, 91, 1, 13, 91, 95, 2, 10, 95, 99, 1, 99, 6, 103, 2, 13, 103,
    107, 1, 107, 2, 111, 1, 111, 9, 0, 99, 2, 14, 0, 0,
  ],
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
    }
  }

  return machine.input;
};

const executeMachine = (input) => {
  const machine = { input: input, index: 0, isHalt: false };
  return execute(machine);
};

// console.log(executeMachine([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]));

// console.log(execute(machine));

module.exports = { execute, executeMachine };
