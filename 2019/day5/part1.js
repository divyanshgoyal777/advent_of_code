const { testCase } = require("./input");

const getInstruction = (machine) => {
  const instruction = machine.program[machine.index];

  return {
    opcode: instruction % 100,
    mode1: Math.floor(instruction / 100) % 10,
    mode2: Math.floor(instruction / 1000) % 10,
    mode3: Math.floor(instruction / 10000) % 10,
  };
};

const getAddresses = (machine) =>
  machine.program.slice(machine.index + 1, machine.index + 4);

const getValue = (machine, parameter, mode) => {
  if (mode === 0) return machine.program[parameter];
  if (mode === 1) return parameter;
};

const add = (machine, mode1, mode2) => {
  const [first, second, resultAddress] = getAddresses(machine);
  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  machine.program[resultAddress] = firstValue + secondValue;

  machine.index += 4;
};

const multiply = (machine, mode1, mode2) => {
  const [first, second, resultAddress] = getAddresses(machine);
  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  machine.program[resultAddress] = firstValue * secondValue;

  machine.index += 4;
};

const input = (machine) => {
  const address = machine.program[machine.index + 1];

  machine.program[address] = machine.inputValue;
  machine.index += 2;
};

const output = (machine, mode1) => {
  const parameter = machine.program[machine.index + 1];

  const value = getValue(machine, parameter, mode1);

  machine.outputs.push(value);
  machine.index += 2;
};

const execute = (machine) => {
  while (!machine.isHalt) {
    const { opcode, mode1, mode2 } = getInstruction(machine);

    switch (opcode) {
      case 1:
        add(machine, mode1, mode2);
        break;
      case 2:
        multiply(machine, mode1, mode2);
        break;
      case 3:
        input(machine);
        break;
      case 4:
        output(machine, mode1);
        break;
      case 99:
        machine.isHalt = true;
        break;
    }
  }

  return machine;
};

const executeMachine = (program, inputValue = 1) => {
  const machine = {
    program: [...program],
    index: 0,
    isHalt: false,
    inputValue,
    outputs: [],
  };

  return execute(machine);
};

console.log(executeMachine(testCase));

// console.log(executeMachine([3, 0, 4, 0, 99], 7));

module.exports = { execute, executeMachine };
