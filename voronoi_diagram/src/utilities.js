const euclideanDistance = (x1, y1, x2, y2) => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

const getMinDistance = (row, column, seeds) => {
  let min = Infinity;
  let nearestSeed = seeds[0];
  for (const seed of seeds) {
    if (min > euclideanDistance(column, row, seed.x, seed.y)) {
      min = euclideanDistance(column, row, seed.x, seed.y);
      nearestSeed = seed;
    }
  }
  return nearestSeed;
};

module.exports = { getMinDistance };
