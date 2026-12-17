const { testCase } = require("./input");
const { permutation } = require("./permutation");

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
  if (machine.inputValue.length === 0) {
    machine.isWaiting = true;
    return;
  }

  const address = machine.program[machine.index + 1];

  machine.program[address] = machine.inputValue.shift();
  machine.index += 2;
  machine.isWaiting = false;
};

const output = (machine, mode1) => {
  const parameter = machine.program[machine.index + 1];

  const value = getValue(machine, parameter, mode1);

  machine.outputs.push(value);
  machine.index += 2;
};

const jumpIfTrue = (machine, mode1, mode2) => {
  const [first, second] = getAddresses(machine);

  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  if (firstValue !== 0) {
    machine.index = secondValue;
  } else {
    machine.index += 3;
  }
};

const jumpIfFalse = (machine, mode1, mode2) => {
  const [first, second] = getAddresses(machine);

  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  if (firstValue === 0) {
    machine.index = secondValue;
  } else {
    machine.index += 3;
  }
};

const lessThan = (machine, mode1, mode2) => {
  const [first, second, resultAddress] = getAddresses(machine);

  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  machine.program[resultAddress] = firstValue < secondValue ? 1 : 0;

  machine.index += 4;
};

const equals = (machine, mode1, mode2) => {
  const [first, second, resultAddress] = getAddresses(machine);

  const firstValue = getValue(machine, first, mode1);
  const secondValue = getValue(machine, second, mode2);

  machine.program[resultAddress] = firstValue === secondValue ? 1 : 0;

  machine.index += 4;
};

const execute = (machine) => {
  if (machine.isHalt || machine.isWaiting) return machine;

  while (!machine.isHalt && !machine.isWaiting) {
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
      case 5:
        jumpIfTrue(machine, mode1, mode2);
        break;
      case 6:
        jumpIfFalse(machine, mode1, mode2);
        break;
      case 7:
        lessThan(machine, mode1, mode2);
        break;
      case 8:
        equals(machine, mode1, mode2);
        break;
      case 99:
        machine.isHalt = true;
        break;
    }
  }

  return machine;
};

const executeMachine = (machine) => {
  machine.isWaiting = false;
  return execute(machine);
};

const sendSequence = (sequence, machines = []) => {
  if (machines.length === 0) {
    machines = sequence.map((phase) => ({
      program: [...testCase],
      index: 0,
      isHalt: false,
      isWaiting: false,
      inputValue: [phase],
      outputs: [],
    }));

    machines[0].inputValue.push(0);
  }

  while (!machines[4].isHalt) {
    for (let j = 0; j < machines.length; j++) {
      const machine = machines[j];
      if (machine.isHalt) continue;
      executeMachine(machine);
      if (machine.outputs.length > 0) {
        const outputValue = machine.outputs[machine.outputs.length - 1];
        machines[(j + 1) % machines.length].inputValue.push(outputValue);
      }
    }
  }

  return machines[4].outputs[machines[4].outputs.length - 1];
};

const sequences = permutation(["5", "6", "7", "8", "9"]);

let max = -Infinity;

for (const sequence of sequences) {
  max = Math.max(max, sendSequence(sequence));
}

console.log(max);

module.exports = { execute, executeMachine };
