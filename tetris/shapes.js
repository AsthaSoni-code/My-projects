const r = require("raylib");
const { matrics } = require("./grid.js");

const shapeMatrics = {
  oneCell: [[1]],
  twoCell1: [[1, 1]],
  twoCell2: [[1], [1]],
  threeCell1: [[1, 1, 1]],
  threeCell2: [[1], [1], [1]],
  threeCell3: [
    [1, 0],
    [1, 1],
  ],
  fourCell1: [[1, 1, 1, 1]],
  fourCell2: [[1], [1], [1], [1]],
  fourCell3: [
    [1, 1],
    [1, 1],
  ],
  fourCell4: [
    [1, 0, 0],
    [1, 1, 1],
  ],
  fourCell5: [
    [0, 0, 1],
    [1, 1, 1],
  ],
  fourCell6: [
    [0, 1, 0],
    [1, 1, 1],
  ],
};

const shapes = [
  "oneCell",
  "twoCell1",
  "twoCell2",
  "threeCell1",
  "threeCell2",
  "threeCell3",
  "fourCell1",
  "fourCell2",
  "fourCell3",
  "fourCell4",
  "fourCell5",
  "fourCell6",
];

const convertToGridCoord = (point, grid) => {
  const { x, y } = point;
  const i = Math.floor(x / grid.size);
  const j = Math.floor(y / grid.size);
  return { i, j };
};

const random = (x1, x2) => {
  return Math.floor(x1 + Math.random() * (x2 - x1));
};

const trimShape = (shape, grid, i, j) => {
  return grid
    .slice(i, i + shape.length)
    .map((row, index) => row.slice(j, j + shape[index].length));
};

const canFill = (shape, trimmedGrid) => {
  return shape.every((row, r) => {
    return row.every((col, c) => {
      if (col === 0) return true;
      return col === 1 && trimmedGrid[r][c] === 0;
    });
  });
};

const fill = (shape, grid, row, col) => {
  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[i].length; j++) {
      grid[row + i][col + j] = shape[i][j];
    }
  }
  return grid;
};

const grid = matrics({ row: 8, column: 8 });

const isIndexValid = (grid, i, j) => {
  const row = i >= 0 && i <= grid.length;
  const column = j >= 0 && j <= grid[0].length;

  return row && column;
};

const updateGrid = (grid, shape, i, j) => {
  if (!isIndexValid(grid, i, j)) return grid;

  const trimmed = trimShape(shape, grid, i, j);

  if (canFill(shape, trimmed)) {
    return fill(shape, grid, i, j);
  }
  return grid;
};

const replaceGridValues = (shape) => {
  //   const grid = matrics({ row: 5, column: 5 });
  //   const row = 1;
  //   const col = 1;
  const trimmed = trimShape(shape, grid, row, col);

  const areEqual = canFill(shape, trimmed);
  fill(shape, grid, row, col);

  return grid;
};

const main = (shape) => {
  //   replaceGridValues(shape);
  /**
   * 1. collect mouse x and y = collecting i and j from console
   * 2. updateGrid(grid, shape, i and j)
   *
   */
};

main([[1]]);

module.exports = { replaceGridValues };
