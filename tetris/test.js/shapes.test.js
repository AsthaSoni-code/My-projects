const { replaceGridValues } = require("../shapes.js");

const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("tetris", () => {
  it("should return 1 at (2, 1)", () => {
    assert.deepStrictEqual(replaceGridValues([[1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return two 1 at 1st row", () => {
    assert.deepStrictEqual(replaceGridValues([[1, 1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return two 1 at 1st column", () => {
    assert.deepStrictEqual(replaceGridValues([[1], [1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return three 1 at 1st row", () => {
    assert.deepStrictEqual(replaceGridValues([[1, 1, 1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return three 1 at 1st column", () => {
    assert.deepStrictEqual(replaceGridValues([[1], [1], [1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return three 1", () => {
    assert.deepStrictEqual(
      replaceGridValues([
        [1, 0],
        [1, 1],
      ]),
      [
        [0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0],
        [0, 1, 1, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
      ],
    );
  });
  it("should return four 1 at 1st row", () => {
    assert.deepStrictEqual(replaceGridValues([[1, 1, 1, 1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });
  it("should return four 1 at 1st column", () => {
    assert.deepStrictEqual(replaceGridValues([[1], [1], [1], [1]]), [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0],
    ]);
  });
  it("should return four 1", () => {
    assert.deepStrictEqual(
      replaceGridValues([
        [1, 1],
        [1, 1],
      ]),
      [
        [0, 0, 0, 0, 0],
        [0, 1, 1, 0, 0],
        [0, 1, 1, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
      ],
    );
  });
  it("should return four 1 ", () => {
    assert.deepStrictEqual(
      replaceGridValues([
        [1, 0, 0],
        [1, 1, 1],
      ]),
      [
        [0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
      ],
    );
  });
  it("should return four 1 ", () => {
    assert.deepStrictEqual(
      replaceGridValues([
        [0, 0, 1],
        [1, 1, 1],
      ]),
      [
        [0, 0, 0, 0, 0],
        [0, 0, 0, 1, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
      ],
    );
  });
  it("should return four 1 ", () => {
    assert.deepStrictEqual(
      replaceGridValues([
        [0, 1, 0],
        [1, 1, 1],
      ]),
      [
        [0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
      ],
    );
  });
});
