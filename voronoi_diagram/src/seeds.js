const r = require("raylib");

const getSeedPoints = (screen, colors) => {
  const numOfSeed = 15;
  const seed = [];
  for (let i = 0; i < numOfSeed; i++) {
    seed.push({
      x: r.GetRandomValue(0, screen.width),
      y: r.GetRandomValue(0, screen.height),
      color: colors[r.GetRandomValue(0, colors.length - 1)],
    });
  }

  return seed;
};

module.exports = { getSeedPoints };
