const assert = require("node:assert");
const { describe, it } = require("node:test");
const { getFuelRequired } = require("../Day1/part1");
const { getAllFuel } = require("../Day1/part2");
const { executeMachine } = require("../day2/part1");

describe("Day 1 Part 1", () => {
  it("Should get 2 for 12", () => {
    assert.strictEqual(getFuelRequired(12), 2);
  });
  it("Should get 2 for 14", () => {
    assert.strictEqual(getFuelRequired(14), 2);
  });
  it("Should get 654 for 1969", () => {
    assert.strictEqual(getFuelRequired(1969), 654);
  });
  it("Should get 33583 for 100756", () => {
    assert.strictEqual(getFuelRequired(100756), 33583);
  });
});

describe("Day 1 Part 2", () => {
  it("Should get [2] for 14", () => {
    assert.deepStrictEqual(getAllFuel(14), [2]);
  });
  it("Should get [654, 216, 70, 21, 5]  for 1969", () => {
    assert.deepStrictEqual(getAllFuel(1969), [654, 216, 70, 21, 5]);
  });
  it("Should get [33583, 11192, 3728, 1240, 411, 135, 43, 12, 2] for 100756", () => {
    assert.deepStrictEqual(
      getAllFuel(100756),
      [33583, 11192, 3728, 1240, 411, 135, 43, 12, 2],
    );
  });
});

describe("Day 2 Part 1", () => {
  it("Should get [3500,9,10,70,2,3,11,0,99,30,40,50] for [1,9,10,3,2,3,11,0,99,30,40,50]", () => {
    assert.deepStrictEqual(
      executeMachine([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]),
      [3500, 9, 10, 70, 2, 3, 11, 0, 99, 30, 40, 50],
    );
  });
  it("Should get [2,0,0,0,99] for [1,0,0,0,99]", () => {
    assert.deepStrictEqual(executeMachine([1, 0, 0, 0, 99]), [2, 0, 0, 0, 99]);
  });
  it("Should get [2,3,0,6,99] for [2,3,0,3,99]", () => {
    assert.deepStrictEqual(executeMachine([2, 3, 0, 3, 99]), [2, 3, 0, 6, 99]);
  });
  it("Should get [2,4,4,5,99,9801] for [2,4,4,5,99,0]", () => {
    assert.deepStrictEqual(
      executeMachine([2, 4, 4, 5, 99, 0]),
      [2, 4, 4, 5, 99, 9801],
    );
  });
  it("Should get [30,1,1,4,2,5,6,0,99] for [1, 1, 1, 4, 99, 5, 6, 0, 99]", () => {
    assert.deepStrictEqual(
      executeMachine([1, 1, 1, 4, 99, 5, 6, 0, 99]),
      [30, 1, 1, 4, 2, 5, 6, 0, 99],
    );
  });
});

describe("Day 2 Part 2", () => {
  it("Should get [3500,9,10,70,2,3,11,0,99,30,40,50] for [1,9,10,3,2,3,11,0,99,30,40,50]", () => {
    assert.deepStrictEqual(
      executeMachine([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]),
      [3500, 9, 10, 70, 2, 3, 11, 0, 99, 30, 40, 50],
    );
  });
  it("Should get [2,0,0,0,99] for [1,0,0,0,99]", () => {
    assert.deepStrictEqual(executeMachine([1, 0, 0, 0, 99]), [2, 0, 0, 0, 99]);
  });
  it("Should get [2,3,0,6,99] for [2,3,0,3,99]", () => {
    assert.deepStrictEqual(executeMachine([2, 3, 0, 3, 99]), [2, 3, 0, 6, 99]);
  });
  it("Should get [2,4,4,5,99,9801] for [2,4,4,5,99,0]", () => {
    assert.deepStrictEqual(
      executeMachine([2, 4, 4, 5, 99, 0]),
      [2, 4, 4, 5, 99, 9801],
    );
  });
  it("Should get [30,1,1,4,2,5,6,0,99] for [1, 1, 1, 4, 99, 5, 6, 0, 99]", () => {
    assert.deepStrictEqual(
      executeMachine([1, 1, 1, 4, 99, 5, 6, 0, 99]),
      [30, 1, 1, 4, 2, 5, 6, 0, 99],
    );
  });
});
