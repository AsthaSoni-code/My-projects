const euclideanDistance = (x1, y1, x2, y2) => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

const manhattanDistance = (x1, y1, x2, y2) => {
  return Math.abs(x1 - x2) + Math.abs(y1 - y2);
};

const isInBoundary = (x, width) => {
  return x <= 0 || x >= width;
};

const getMinDistance = (row, column, seeds) => {
  let min = Infinity;
  let nearestSeed = seeds[0];
  for (const seed of seeds) {
    const distance = euclideanDistance(column, row, seed.x, seed.y);
    // const distance = manhattanDistance(column, row, seed.x, seed.y);
    if (min > distance) {
      min = distance;
      nearestSeed = seed;
    }
  }
  return nearestSeed;
};

module.exports = { getMinDistance, isInBoundary };
