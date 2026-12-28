const r = require("raylib");

const seedColours = () => {
  return [
    { r: 255, g: 173, b: 173, a: 255 },
    { r: 255, g: 214, b: 165, a: 255 },
    { r: 253, g: 255, b: 182, a: 255 },
    { r: 202, g: 255, b: 191, a: 255 },
    { r: 155, g: 246, b: 255, a: 255 },
    { r: 160, g: 196, b: 255, a: 255 },
    { r: 189, g: 178, b: 255, a: 255 },
    { r: 255, g: 198, b: 255, a: 255 },
    { r: 241, g: 192, b: 232, a: 255 },
    { r: 208, g: 244, b: 222, a: 255 },
    { r: 255, g: 179, b: 193, a: 255 },
    { r: 255, g: 204, b: 213, a: 255 },
    { r: 255, g: 229, b: 236, a: 255 },
  ];
};

const getSeedPoints = (screen, colors, numOfSeed) => {
  const seed = [];
  for (let i = 0; i < numOfSeed; i++) {
    seed.push({
      x: r.GetRandomValue(0, screen.width),
      y: r.GetRandomValue(0, screen.height),
      color: colors[r.GetRandomValue(0, colors.length - 1)],
      speed: Math.floor(r.GetRandomValue(-3, 6)),
    });
  }

  return seed;
};

module.exports = { getSeedPoints, seedColours };
